package com.hainan.trip;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;

import androidx.core.content.pm.PackageInfoCompat;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Iterator;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Manages atomic, SHA-256 verified hot-update overlays for itinerary data and offline map images.
 */
public final class ContentOverlayStore {
    private static final String PREFS_NAME = "hainan_content_overlay";
    private static final String KEY_APK_VERSION_CODE = "overlay_apk_version_code";
    private static final String OVERLAY_ROOT = "content-overlay";
    private static final String DIR_ACTIVE = "active";
    private static final String DIR_STAGING = "staging";
    private static final String DIR_BACKUP = "backup";
    private static final String MANIFEST_NAME = "manifest.json";
    private static final String BUNDLED_MANIFEST_ASSET = "public/content-manifest.json";
    private static final int SUPPORTED_SCHEMA_VERSION = 1;
    private static final int MAX_MANIFEST_BYTES = 2 * 1024 * 1024;
    private static final long MAX_ASSET_BYTES = 12L * 1024 * 1024;
    private static final String ALLOWED_HOST = "huangyingting.github.io";

    private static final Pattern SAFE_IMAGE_NAME = Pattern.compile("^[a-zA-Z0-9._-]+\\.(png|jpg|jpeg|webp)$");
    private static final Pattern HEX_SHA256 = Pattern.compile("^[0-9a-fA-F]{64}$");

    private ContentOverlayStore() {}

    public static final class Status {
        public final String version;
        public final String source;
        public final String generatedAt;
        public final int fileCount;

        Status(String version, String source, String generatedAt, int fileCount) {
            this.version = version;
            this.source = source;
            this.generatedAt = generatedAt;
            this.fileCount = fileCount;
        }
    }

    public static final class SyncResult {
        public final boolean updated;
        public final String version;
        public final int changedCount;
        public final String generatedAt;
        public final String source;

        SyncResult(boolean updated, String version, int changedCount, String generatedAt, String source) {
            this.updated = updated;
            this.version = version;
            this.changedCount = changedCount;
            this.generatedAt = generatedAt;
            this.source = source;
        }
    }

    public static boolean isAllowedRelativePath(String rel) {
        if (rel == null || rel.isEmpty()) return false;
        if (rel.startsWith("/") || rel.contains("\\") || rel.contains("..") || rel.contains("%")) {
            return false;
        }
        if ("assets/js/trip-data.js".equals(rel) || "assets/js/route-stops.js".equals(rel)) {
            return true;
        }
        if (rel.startsWith("assets/images/daily-maps/")) {
            String name = rel.substring("assets/images/daily-maps/".length());
            return SAFE_IMAGE_NAME.matcher(name).matches();
        }
        if (rel.startsWith("assets/images/scenic-maps/")) {
            String name = rel.substring("assets/images/scenic-maps/".length());
            return SAFE_IMAGE_NAME.matcher(name).matches();
        }
        return false;
    }

    public static long getApkVersionCode(Context ctx) {
        try {
            PackageInfo info = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return PackageInfoCompat.getLongVersionCode(info);
        } catch (PackageManager.NameNotFoundException e) {
            return 0L;
        }
    }

    public static String getApkVersionName(Context ctx) {
        try {
            PackageInfo info = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return info.versionName != null ? info.versionName : "1.0.0";
        } catch (PackageManager.NameNotFoundException e) {
            return "1.0.0";
        }
    }

    public static synchronized void clearIfApkUpgraded(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        long savedCode = prefs.getLong(KEY_APK_VERSION_CODE, -1L);
        long currentCode = getApkVersionCode(ctx);
        if (savedCode != -1L && savedCode != currentCode) {
            resetOverlay(ctx);
        }
    }

    public static synchronized boolean hasActiveOverlay(Context ctx) {
        File manifest = new File(getActiveDir(ctx), MANIFEST_NAME);
        return manifest.isFile();
    }

    public static synchronized void resetOverlay(Context ctx) {
        File root = new File(ctx.getFilesDir(), OVERLAY_ROOT);
        deleteRecursive(root);
        ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .remove(KEY_APK_VERSION_CODE)
            .apply();
    }

    public static File resolveOverlayFile(Context ctx, String urlPath) {
        if (urlPath == null || urlPath.isEmpty()) return null;
        String rel = urlPath.startsWith("/") ? urlPath.substring(1) : urlPath;
        if (!isAllowedRelativePath(rel)) return null;
        File activeDir = getActiveDir(ctx);
        if (!activeDir.isDirectory()) return null;
        File candidate = new File(activeDir, rel);
        if (!candidate.isFile()) return null;
        try {
            String baseCanonical = activeDir.getCanonicalPath() + File.separator;
            String fileCanonical = candidate.getCanonicalPath();
            if (!fileCanonical.startsWith(baseCanonical)) {
                return null;
            }
            return candidate;
        } catch (IOException e) {
            return null;
        }
    }

    public static synchronized Status getStatus(Context ctx) {
        JSONObject active = readJsonFile(new File(getActiveDir(ctx), MANIFEST_NAME));
        if (active != null) {
            JSONObject files = active.optJSONObject("files");
            return new Status(
                active.optString("version", "unknown"),
                "overlay",
                active.optString("generatedAt", ""),
                files != null ? files.length() : 0
            );
        }
        JSONObject bundled = readBundledManifest(ctx);
        if (bundled != null) {
            JSONObject files = bundled.optJSONObject("files");
            return new Status(
                bundled.optString("version", "bundled"),
                "bundled",
                bundled.optString("generatedAt", ""),
                files != null ? files.length() : 0
            );
        }
        return new Status("bundled", "bundled", "", 0);
    }

    public static synchronized SyncResult syncFromRemote(Context ctx, String baseUrl) throws IOException {
        Uri parsedBase = Uri.parse(baseUrl);
        if (!"https".equals(parsedBase.getScheme()) || !ALLOWED_HOST.equals(parsedBase.getHost())) {
            throw new IOException("Untrusted content sync host");
        }
        String normalizedBase = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
        String manifestBody = fetchText(normalizedBase + "content-manifest.json?t=" + System.currentTimeMillis());

        JSONObject remote;
        try {
            remote = new JSONObject(manifestBody);
        } catch (JSONException e) {
            throw new IOException("Invalid remote content manifest", e);
        }

        int schemaVersion = remote.optInt("schemaVersion", -1);
        if (schemaVersion != SUPPORTED_SCHEMA_VERSION) {
            throw new IOException("Incompatible content schema version: " + schemaVersion);
        }
        String remoteVersion = remote.optString("version", "");
        String remoteGeneratedAt = remote.optString("generatedAt", "");
        JSONObject remoteFiles = remote.optJSONObject("files");
        if (remoteVersion.isEmpty() || remoteFiles == null || remoteFiles.length() == 0) {
            throw new IOException("Incomplete remote content manifest");
        }

        JSONObject bundled = readBundledManifest(ctx);
        JSONObject bundledFiles = bundled != null ? bundled.optJSONObject("files") : null;
        JSONObject active = readJsonFile(new File(getActiveDir(ctx), MANIFEST_NAME));
        String currentVersion = active != null
            ? active.optString("version", "")
            : (bundled != null ? bundled.optString("version", "") : "");

        if (remoteVersion.equals(currentVersion)) {
            return new SyncResult(
                false,
                remoteVersion,
                0,
                remoteGeneratedAt,
                active != null ? "overlay" : "bundled"
            );
        }

        // If remote matches bundled APK exactly, remove any stale overlay.
        if (bundled != null && remoteVersion.equals(bundled.optString("version", ""))) {
            boolean hadOverlay = hasActiveOverlay(ctx);
            resetOverlay(ctx);
            return new SyncResult(hadOverlay, remoteVersion, 0, remoteGeneratedAt, "bundled");
        }

        File root = new File(ctx.getFilesDir(), OVERLAY_ROOT);
        File activeDir = new File(root, DIR_ACTIVE);
        File stagingDir = new File(root, DIR_STAGING);
        File backupDir = new File(root, DIR_BACKUP);
        deleteRecursive(stagingDir);
        if (!stagingDir.mkdirs()) {
            throw new IOException("Unable to create content staging directory");
        }

        int changedCount = 0;
        try {
            Iterator<String> keys = remoteFiles.keys();
            while (keys.hasNext()) {
                String rel = keys.next();
                if (!isAllowedRelativePath(rel)) {
                    throw new IOException("Disallowed path in remote manifest: " + rel);
                }
                JSONObject meta = remoteFiles.optJSONObject(rel);
                if (meta == null) {
                    throw new IOException("Missing metadata for " + rel);
                }
                String expectedSha = meta.optString("sha256", "");
                long expectedSize = meta.optLong("size", -1L);
                if (!HEX_SHA256.matcher(expectedSha).matches() || expectedSize <= 0 || expectedSize > MAX_ASSET_BYTES) {
                    throw new IOException("Invalid file checksum or size for " + rel);
                }

                // Skip files already identical to bundled APK assets so they fall through directly.
                if (bundledFiles != null) {
                    JSONObject bMeta = bundledFiles.optJSONObject(rel);
                    if (bMeta != null && expectedSha.equalsIgnoreCase(bMeta.optString("sha256", ""))) {
                        continue;
                    }
                }

                File stagedFile = new File(stagingDir, rel);
                File parent = stagedFile.getParentFile();
                if (parent != null && !parent.exists() && !parent.mkdirs()) {
                    throw new IOException("Unable to create parent dir for " + rel);
                }

                // Reuse verified file from current active overlay if unchanged.
                File existingActive = new File(activeDir, rel);
                if (existingActive.isFile() && expectedSha.equalsIgnoreCase(sha256File(existingActive))) {
                    copyFile(existingActive, stagedFile);
                    continue;
                }

                downloadAndVerify(normalizedBase + rel + "?v=" + remoteVersion, stagedFile, expectedSha, MAX_ASSET_BYTES);
                changedCount++;
            }

            // Write verified manifest to staging
            try (FileOutputStream fos = new FileOutputStream(new File(stagingDir, MANIFEST_NAME))) {
                fos.write(remote.toString().getBytes(StandardCharsets.UTF_8));
            }

            // Atomic swap staging -> active
            deleteRecursive(backupDir);
            if (activeDir.exists() && !activeDir.renameTo(backupDir)) {
                throw new IOException("Failed to rotate previous overlay");
            }
            if (!stagingDir.renameTo(activeDir)) {
                if (backupDir.exists()) {
                    // Best-effort restore
                    backupDir.renameTo(activeDir);
                }
                throw new IOException("Failed to activate updated content");
            }
            deleteRecursive(backupDir);

            ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putLong(KEY_APK_VERSION_CODE, getApkVersionCode(ctx))
                .apply();

            return new SyncResult(true, remoteVersion, changedCount, remoteGeneratedAt, "overlay");
        } catch (IOException e) {
            deleteRecursive(stagingDir);
            throw e;
        }
    }

    private static File getActiveDir(Context ctx) {
        return new File(new File(ctx.getFilesDir(), OVERLAY_ROOT), DIR_ACTIVE);
    }

    private static JSONObject readBundledManifest(Context ctx) {
        try (InputStream is = ctx.getAssets().open(BUNDLED_MANIFEST_ASSET)) {
            byte[] data = readAllBytes(is, MAX_MANIFEST_BYTES);
            return new JSONObject(new String(data, StandardCharsets.UTF_8));
        } catch (IOException | JSONException e) {
            return null;
        }
    }

    private static JSONObject readJsonFile(File file) {
        if (!file.isFile()) return null;
        try (InputStream is = new FileInputStream(file)) {
            byte[] data = readAllBytes(is, MAX_MANIFEST_BYTES);
            return new JSONObject(new String(data, StandardCharsets.UTF_8));
        } catch (IOException | JSONException e) {
            return null;
        }
    }

    private static String fetchText(String urlStr) throws IOException {
        HttpURLConnection conn = openHttps(urlStr);
        try {
            int code = conn.getResponseCode();
            if (code != HttpURLConnection.HTTP_OK) {
                throw new IOException("HTTP " + code + " fetching " + urlStr);
            }
            try (InputStream is = new BufferedInputStream(conn.getInputStream())) {
                return new String(readAllBytes(is, MAX_MANIFEST_BYTES), StandardCharsets.UTF_8);
            }
        } finally {
            conn.disconnect();
        }
    }

    private static void downloadAndVerify(String urlStr, File dest, String expectedSha256, long maxBytes) throws IOException {
        HttpURLConnection conn = openHttps(urlStr);
        try {
            int code = conn.getResponseCode();
            if (code != HttpURLConnection.HTTP_OK) {
                throw new IOException("HTTP " + code + " downloading " + urlStr);
            }
            MessageDigest md = sha256Digest();
            long total = 0;
            byte[] buf = new byte[16 * 1024];
            try (InputStream is = new BufferedInputStream(conn.getInputStream());
                 FileOutputStream fos = new FileOutputStream(dest)) {
                int n;
                while ((n = is.read(buf)) != -1) {
                    total += n;
                    if (total > maxBytes) {
                        throw new IOException("Downloaded asset exceeds size limit");
                    }
                    md.update(buf, 0, n);
                    fos.write(buf, 0, n);
                }
            }
            String actual = toHex(md.digest());
            if (!expectedSha256.equalsIgnoreCase(actual)) {
                dest.delete();
                throw new IOException("SHA-256 mismatch for " + dest.getName());
            }
        } finally {
            conn.disconnect();
        }
    }

    private static HttpURLConnection openHttps(String urlStr) throws IOException {
        Uri uri = Uri.parse(urlStr);
        if (!"https".equals(uri.getScheme()) || !ALLOWED_HOST.equals(uri.getHost())) {
            throw new IOException("Disallowed content download URL");
        }
        HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();
        conn.setInstanceFollowRedirects(false);
        conn.setConnectTimeout(10_000);
        conn.setReadTimeout(20_000);
        conn.setRequestProperty("Cache-Control", "no-cache");
        conn.setRequestProperty("User-Agent", "HainanTripApp/Android");
        return conn;
    }

    private static byte[] readAllBytes(InputStream is, int maxBytes) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int total = 0;
        int n;
        while ((n = is.read(buf)) != -1) {
            total += n;
            if (total > maxBytes) {
                throw new IOException("Payload too large");
            }
            baos.write(buf, 0, n);
        }
        return baos.toByteArray();
    }

    private static void copyFile(File src, File dst) throws IOException {
        byte[] buf = new byte[16 * 1024];
        try (InputStream is = new FileInputStream(src);
             FileOutputStream fos = new FileOutputStream(dst)) {
            int n;
            while ((n = is.read(buf)) != -1) {
                fos.write(buf, 0, n);
            }
        }
    }

    private static String sha256File(File file) throws IOException {
        MessageDigest md = sha256Digest();
        byte[] buf = new byte[16 * 1024];
        try (InputStream is = new FileInputStream(file)) {
            int n;
            while ((n = is.read(buf)) != -1) {
                md.update(buf, 0, n);
            }
        }
        return toHex(md.digest());
    }

    private static MessageDigest sha256Digest() throws IOException {
        try {
            return MessageDigest.getInstance("SHA-256");
        } catch (NoSuchAlgorithmException e) {
            throw new IOException("SHA-256 unavailable", e);
        }
    }

    private static String toHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(String.format(Locale.US, "%02x", b & 0xff));
        }
        return sb.toString();
    }

    private static void deleteRecursive(File target) {
        if (target == null || !target.exists()) return;
        if (target.isDirectory()) {
            File[] children = target.listFiles();
            if (children != null) {
                for (File child : children) {
                    deleteRecursive(child);
                }
            }
        }
        target.delete();
    }
}
