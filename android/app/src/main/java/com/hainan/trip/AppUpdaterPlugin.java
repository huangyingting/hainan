package com.hainan.trip;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Provides in-app APK self-update (via GitHub Releases) and itinerary content hot-sync (via GitHub Pages).
 */
@CapacitorPlugin(name = "AppUpdater")
public class AppUpdaterPlugin extends Plugin {
    private static final String PAGES_BASE_URL = "https://huangyingting.github.io/hainan/";
    private static final String RELEASE_API_URL = "https://api.github.com/repos/huangyingting/hainan/releases/latest";
    private static final String RELEASE_PAGE_URL = "https://github.com/huangyingting/hainan/releases/latest";
    private static final String APK_DIR_NAME = "updates";
    private static final String APK_FILE_NAME = "hainan-trip-update.apk";
    private static final int MAX_REDIRECTS = 5;
    private static final long MAX_APK_BYTES = 150L * 1024 * 1024;

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean downloading = new AtomicBoolean(false);

    @Override
    protected void handleOnDestroy() {
        executor.shutdownNow();
        super.handleOnDestroy();
    }

    @PluginMethod
    public void getAppState(PluginCall call) {
        Context ctx = getContext();
        ContentOverlayStore.Status status = ContentOverlayStore.getStatus(ctx);
        JSObject ret = new JSObject();
        ret.put("versionName", ContentOverlayStore.getApkVersionName(ctx));
        ret.put("versionCode", ContentOverlayStore.getApkVersionCode(ctx));
        ret.put("contentVersion", status.version);
        ret.put("contentSource", status.source);
        ret.put("contentGeneratedAt", status.generatedAt);
        ret.put("contentFileCount", status.fileCount);
        ret.put("hasDownloadedApk", getUpdateApkFile(ctx).isFile());
        ret.put("canInstallPackages", canInstallPackages(ctx));
        ret.put("releasePageUrl", RELEASE_PAGE_URL);
        call.resolve(ret);
    }

    @PluginMethod
    public void syncContent(PluginCall call) {
        Context ctx = getContext().getApplicationContext();
        executor.execute(() -> {
            try {
                ContentOverlayStore.SyncResult result = ContentOverlayStore.syncFromRemote(ctx, PAGES_BASE_URL);
                JSObject ret = new JSObject();
                ret.put("updated", result.updated);
                ret.put("version", result.version);
                ret.put("changedCount", result.changedCount);
                ret.put("generatedAt", result.generatedAt);
                ret.put("source", result.source);
                call.resolve(ret);
            } catch (IOException e) {
                call.reject("行程数据同步失败：" + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void resetContentOverlay(PluginCall call) {
        Context ctx = getContext().getApplicationContext();
        ContentOverlayStore.resetOverlay(ctx);
        ContentOverlayStore.Status status = ContentOverlayStore.getStatus(ctx);
        JSObject ret = new JSObject();
        ret.put("version", status.version);
        ret.put("source", status.source);
        call.resolve(ret);
    }

    @PluginMethod
    public void checkApkUpdate(PluginCall call) {
        Context ctx = getContext().getApplicationContext();
        executor.execute(() -> {
            try {
                String currentVersion = ContentOverlayStore.getApkVersionName(ctx);
                long currentCode = ContentOverlayStore.getApkVersionCode(ctx);

                JSONObject release = fetchLatestReleaseJson();
                String tag = release.optString("tag_name", "");
                String latestVersion = stripLeadingV(tag);
                String releaseUrl = release.optString("html_url", RELEASE_PAGE_URL);
                String notes = release.optString("body", "");

                String apkName = "";
                String downloadUrl = "";
                long apkSize = 0L;
                String apkSha256 = "";

                JSONArray assets = release.optJSONArray("assets");
                if (assets != null) {
                    for (int i = 0; i < assets.length(); i++) {
                        JSONObject asset = assets.optJSONObject(i);
                        if (asset == null) continue;
                        String name = asset.optString("name", "");
                        if (name.toLowerCase(Locale.US).endsWith(".apk")) {
                            apkName = name;
                            downloadUrl = asset.optString("browser_download_url", "");
                            apkSize = asset.optLong("size", 0L);
                            String digest = asset.optString("digest", "");
                            if (digest.startsWith("sha256:")) {
                                apkSha256 = digest.substring("sha256:".length()).trim();
                            }
                            break;
                        }
                    }
                }

                boolean hasUpdate = !latestVersion.isEmpty()
                    && !downloadUrl.isEmpty()
                    && isTrustedDownloadUrl(downloadUrl)
                    && compareVersions(latestVersion, currentVersion) > 0;

                JSObject ret = new JSObject();
                ret.put("currentVersion", currentVersion);
                ret.put("currentVersionCode", currentCode);
                ret.put("latestVersion", latestVersion);
                ret.put("hasUpdate", hasUpdate);
                ret.put("downloadUrl", downloadUrl);
                ret.put("releaseUrl", isTrustedReleasePageUrl(releaseUrl) ? releaseUrl : RELEASE_PAGE_URL);
                ret.put("notes", notes);
                ret.put("apkName", apkName);
                ret.put("apkSize", apkSize);
                ret.put("apkSha256", apkSha256);
                call.resolve(ret);
            } catch (IOException | JSONException e) {
                call.reject("检查新版本失败：" + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void downloadAndInstallApk(PluginCall call) {
        String downloadUrl = call.getString("downloadUrl");
        String expectedSha256 = call.getString("sha256", "");
        if (downloadUrl == null || !isTrustedDownloadUrl(downloadUrl)) {
            call.reject("无效的 APK 下载地址");
            return;
        }
        if (!downloading.compareAndSet(false, true)) {
            call.reject("正在下载安装包，请稍候");
            return;
        }

        Context ctx = getContext().getApplicationContext();
        executor.execute(() -> {
            File updateDir = new File(ctx.getCacheDir(), APK_DIR_NAME);
            File partFile = new File(updateDir, APK_FILE_NAME + ".part");
            File targetFile = new File(updateDir, APK_FILE_NAME);
            try {
                if (!updateDir.exists() && !updateDir.mkdirs()) {
                    throw new IOException("无法创建下载缓存目录");
                }
                if (partFile.exists()) partFile.delete();

                downloadApkFile(downloadUrl, partFile, expectedSha256);

                if (targetFile.exists() && !targetFile.delete()) {
                    throw new IOException("无法清理旧的安装包缓存");
                }
                if (!partFile.renameTo(targetFile)) {
                    throw new IOException("保存安装包失败");
                }

                String status = launchApkInstaller(targetFile);
                JSObject ret = new JSObject();
                ret.put("status", status);
                call.resolve(ret);
            } catch (IOException | ActivityNotFoundException | SecurityException e) {
                partFile.delete();
                call.reject("下载或启动安装失败：" + e.getMessage(), e);
            } finally {
                downloading.set(false);
            }
        });
    }

    @PluginMethod
    public void installDownloadedApk(PluginCall call) {
        File apkFile = getUpdateApkFile(getContext());
        if (!apkFile.isFile()) {
            call.reject("未找到已下载的安装包，请重新下载");
            return;
        }
        try {
            String status = launchApkInstaller(apkFile);
            JSObject ret = new JSObject();
            ret.put("status", status);
            call.resolve(ret);
        } catch (IOException | ActivityNotFoundException | SecurityException e) {
            call.reject("无法启动系统安装界面：" + e.getMessage(), e);
        }
    }

    @PluginMethod
    public void openReleasePage(PluginCall call) {
        String url = call.getString("url", RELEASE_PAGE_URL);
        if (url == null || (!isTrustedReleasePageUrl(url) && !isTrustedDownloadUrl(url))) {
            call.reject("无效的发布页地址");
            return;
        }
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getActivity().startActivity(intent);
            call.resolve();
        } catch (ActivityNotFoundException | SecurityException e) {
            call.reject("无法打开系统浏览器", e);
        }
    }

    private String launchApkInstaller(File apkFile) throws IOException {
        android.app.Activity activity = getActivity();
        if (activity == null || activity.isFinishing()) {
            throw new IOException("应用页面不可用，无法打开安装界面");
        }
        Context ctx = getContext();
        if (!canInstallPackages(ctx)) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Intent settingsIntent = new Intent(
                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + ctx.getPackageName())
                );
                settingsIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(settingsIntent);
            }
            return "needs_permission";
        }

        Uri apkUri = FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", apkFile);
        Intent installIntent = new Intent(Intent.ACTION_VIEW);
        installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
        installIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_GRANT_READ_URI_PERMISSION);
        activity.startActivity(installIntent);
        return "installing";
    }

    private static boolean canInstallPackages(Context ctx) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            return ctx.getPackageManager().canRequestPackageInstalls();
        }
        return true;
    }

    private static File getUpdateApkFile(Context ctx) {
        return new File(new File(ctx.getCacheDir(), APK_DIR_NAME), APK_FILE_NAME);
    }

    private JSONObject fetchLatestReleaseJson() throws IOException, JSONException {
        HttpURLConnection conn = (HttpURLConnection) new URL(RELEASE_API_URL).openConnection();
        conn.setConnectTimeout(10_000);
        conn.setReadTimeout(15_000);
        conn.setRequestProperty("Accept", "application/vnd.github+json");
        conn.setRequestProperty("User-Agent", "HainanTripApp/Android");
        try {
            int code = conn.getResponseCode();
            if (code != HttpURLConnection.HTTP_OK) {
                throw new IOException("HTTP " + code);
            }
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int total = 0;
            try (InputStream is = new BufferedInputStream(conn.getInputStream())) {
                int n;
                while ((n = is.read(buf)) != -1) {
                    total += n;
                    if (total > 2 * 1024 * 1024) throw new IOException("Release metadata too large");
                    baos.write(buf, 0, n);
                }
            }
            return new JSONObject(new String(baos.toByteArray(), StandardCharsets.UTF_8));
        } finally {
            conn.disconnect();
        }
    }

    private void downloadApkFile(String initialUrl, File dest, String expectedSha256) throws IOException {
        String currentUrl = initialUrl;
        HttpURLConnection conn = null;
        try {
            for (int hop = 0; hop <= MAX_REDIRECTS; hop++) {
                if (hop == 0 ? !isTrustedDownloadUrl(currentUrl) : !isTrustedRedirectUrl(currentUrl)) {
                    throw new IOException("不受信任的跳转下载地址");
                }
                conn = (HttpURLConnection) new URL(currentUrl).openConnection();
                conn.setInstanceFollowRedirects(false);
                conn.setConnectTimeout(15_000);
                conn.setReadTimeout(30_000);
                conn.setRequestProperty("User-Agent", "HainanTripApp/Android");
                int code = conn.getResponseCode();
                if (code == HttpURLConnection.HTTP_MOVED_PERM
                    || code == HttpURLConnection.HTTP_MOVED_TEMP
                    || code == HttpURLConnection.HTTP_SEE_OTHER
                    || code == 307 || code == 308) {
                    String location = conn.getHeaderField("Location");
                    conn.disconnect();
                    conn = null;
                    if (location == null || location.isEmpty()) {
                        throw new IOException("下载跳转缺少目标地址");
                    }
                    currentUrl = new URL(new URL(currentUrl), location).toString();
                    continue;
                }
                if (code != HttpURLConnection.HTTP_OK) {
                    throw new IOException("HTTP " + code);
                }
                break;
            }
            if (conn == null) {
                throw new IOException("下载跳转次数过多");
            }

            long contentLength = conn.getContentLengthLong();
            if (contentLength > MAX_APK_BYTES) {
                throw new IOException("安装包体积超出限制");
            }

            MessageDigest md;
            try {
                md = MessageDigest.getInstance("SHA-256");
            } catch (NoSuchAlgorithmException e) {
                throw new IOException("SHA-256 unavailable", e);
            }

            long downloaded = 0;
            long lastNotify = 0;
            byte[] header = new byte[4];
            int headerRead = 0;
            byte[] buf = new byte[32 * 1024];

            try (InputStream is = new BufferedInputStream(conn.getInputStream());
                 FileOutputStream fos = new FileOutputStream(dest)) {
                int n;
                while ((n = is.read(buf)) != -1) {
                    if (headerRead < 4) {
                        int copy = Math.min(4 - headerRead, n);
                        System.arraycopy(buf, 0, header, headerRead, copy);
                        headerRead += copy;
                    }
                    downloaded += n;
                    if (downloaded > MAX_APK_BYTES) {
                        throw new IOException("安装包下载超过大小限制");
                    }
                    md.update(buf, 0, n);
                    fos.write(buf, 0, n);

                    long now = System.currentTimeMillis();
                    if (now - lastNotify >= 150) {
                        lastNotify = now;
                        emitDownloadProgress(downloaded, contentLength);
                    }
                }
            }
            emitDownloadProgress(downloaded, contentLength);

            if (downloaded == 0 || headerRead < 4
                || header[0] != 0x50 || header[1] != 0x4B || header[2] != 0x03 || header[3] != 0x04) {
                throw new IOException("下载文件不是有效的 APK 安装包");
            }
            if (contentLength > 0 && downloaded != contentLength) {
                throw new IOException("安装包下载不完整");
            }
            if (expectedSha256 != null && !expectedSha256.isEmpty()) {
                String actual = toHex(md.digest());
                if (!expectedSha256.equalsIgnoreCase(actual)) {
                    throw new IOException("安装包校验失败（SHA-256 不一致）");
                }
            }
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private void emitDownloadProgress(long downloaded, long total) {
        JSObject data = new JSObject();
        data.put("downloadedBytes", downloaded);
        data.put("totalBytes", total);
        int percent = total > 0 ? (int) Math.min(100L, (downloaded * 100L) / total) : -1;
        data.put("percent", percent);
        notifyListeners("apkDownloadProgress", data);
    }

    static boolean isTrustedDownloadUrl(String url) {
        if (url == null) return false;
        Uri uri = Uri.parse(url);
        if (!"https".equals(uri.getScheme())) return false;
        String host = uri.getHost();
        if (host == null) return false;
        String path = uri.getPath();
        return "github.com".equalsIgnoreCase(host)
            && path != null && path.startsWith("/huangyingting/hainan/releases/download/");
    }

    static boolean isTrustedRedirectUrl(String url) {
        if (isTrustedDownloadUrl(url)) return true;
        if (url == null) return false;
        Uri uri = Uri.parse(url);
        if (!"https".equals(uri.getScheme())) return false;
        String host = uri.getHost();
        if (host == null) return false;
        String lower = host.toLowerCase(Locale.US);
        return lower.endsWith(".githubusercontent.com");
    }

    static boolean isTrustedReleasePageUrl(String url) {
        if (url == null) return false;
        Uri uri = Uri.parse(url);
        if (!"https".equals(uri.getScheme())) return false;
        String host = uri.getHost();
        String path = uri.getPath();
        return "github.com".equalsIgnoreCase(host)
            && path != null && path.startsWith("/huangyingting/hainan/releases");
    }

    static String stripLeadingV(String version) {
        if (version == null) return "";
        String trimmed = version.trim();
        return (trimmed.startsWith("v") || trimmed.startsWith("V")) ? trimmed.substring(1) : trimmed;
    }

    static int compareVersions(String a, String b) {
        String[] pa = stripLeadingV(a).split("\\.");
        String[] pb = stripLeadingV(b).split("\\.");
        int len = Math.max(pa.length, pb.length);
        for (int i = 0; i < len; i++) {
            int va = i < pa.length ? parseIntSafe(pa[i]) : 0;
            int vb = i < pb.length ? parseIntSafe(pb[i]) : 0;
            if (va != vb) return Integer.compare(va, vb);
        }
        return 0;
    }

    private static int parseIntSafe(String part) {
        String digits = part.replaceAll("[^0-9].*$", "");
        if (digits.isEmpty()) return 0;
        try {
            return Integer.parseInt(digits);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private static String toHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(String.format(Locale.US, "%02x", b & 0xff));
        }
        return sb.toString();
    }
}
