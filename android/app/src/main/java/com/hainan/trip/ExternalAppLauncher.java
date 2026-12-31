package com.hainan.trip;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Opens external URLs by preferring installed native Android apps before falling back to a browser.
 */
public final class ExternalAppLauncher {
    private static final String PROBE_HOST = "https://www.example.invalid/";
    private static final String PROBE_HOST_HTTP = "http://www.example.invalid/";

    private ExternalAppLauncher() {}

    public enum Outcome {
        APP_SCHEME,
        NATIVE_APP,
        BROWSER
    }

    public static boolean tryStartUri(Context context, Uri uri, String preferredPackage) {
        if (preferredPackage != null && !preferredPackage.isEmpty()) {
            Intent targeted = buildViewIntent(context, uri);
            targeted.setPackage(preferredPackage);
            if (startSafely(context, targeted)) {
                return true;
            }
        }
        Intent generic = buildViewIntent(context, uri);
        return startSafely(context, generic);
    }

    public static Outcome openExternalUrl(Context context, Uri webUri) {
        if (context == null || webUri == null) {
            throw new ActivityNotFoundException("Missing target URL");
        }
        String scheme = webUri.getScheme();
        if (!"https".equalsIgnoreCase(scheme) && !"http".equalsIgnoreCase(scheme)) {
            throw new ActivityNotFoundException("Unsupported scheme: " + scheme);
        }

        // Tier 1: Explicit deep-link schemes for known apps (Ctrip, Amap, etc.).
        List<ExternalAppRouter.Candidate> candidates = ExternalAppRouter.buildCandidates(webUri.toString());
        for (ExternalAppRouter.Candidate c : candidates) {
            if (tryStartUri(context, Uri.parse(c.uri), c.packageName)) {
                return Outcome.APP_SCHEME;
            }
        }

        // Tier 2a: Android 11+ native App Link resolution (strictly excludes browsers).
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            Intent nonBrowser = buildViewIntent(context, webUri);
            nonBrowser.addCategory(Intent.CATEGORY_BROWSABLE);
            nonBrowser.addFlags(Intent.FLAG_ACTIVITY_REQUIRE_NON_BROWSER);
            if (startSafely(context, nonBrowser)) {
                return Outcome.NATIVE_APP;
            }
        }

        // Tier 2b: Domain-specific non-browser Activity matching (helps apps without assetlinks.json).
        if (tryStartDedicatedNonBrowserApp(context, webUri)) {
            return Outcome.NATIVE_APP;
        }

        // Tier 3: Standard browser fallback.
        Intent browserIntent = buildViewIntent(context, webUri);
        context.startActivity(browserIntent);
        return Outcome.BROWSER;
    }

    private static boolean tryStartDedicatedNonBrowserApp(Context context, Uri webUri) {
        PackageManager pm = context.getPackageManager();
        if (pm == null) return false;

        Set<String> excludedPackages = collectGenericHandlerPackages(pm, webUri.getScheme());
        excludedPackages.add(context.getPackageName());
        excludedPackages.add("android");

        Intent queryIntent = new Intent(Intent.ACTION_VIEW, webUri);
        List<ResolveInfo> resolved = pm.queryIntentActivities(queryIntent, PackageManager.MATCH_ALL);
        if (resolved == null || resolved.isEmpty()) return false;

        for (ResolveInfo info : resolved) {
            ActivityInfo ai = info.activityInfo;
            if (ai == null || !ai.exported || !ai.enabled) continue;
            if (ai.packageName == null || excludedPackages.contains(ai.packageName)) continue;

            Intent explicit = buildViewIntent(context, webUri);
            explicit.setClassName(ai.packageName, ai.name);
            if (startSafely(context, explicit)) {
                return true;
            }
        }
        return false;
    }

    private static Set<String> collectGenericHandlerPackages(PackageManager pm, String scheme) {
        Set<String> pkgs = new HashSet<>();
        String probeUrl = "http".equalsIgnoreCase(scheme) ? PROBE_HOST_HTTP : PROBE_HOST;
        addResolvedPackages(pm, new Intent(Intent.ACTION_VIEW, Uri.parse(probeUrl)), pkgs);

        Intent browserSelector = new Intent(Intent.ACTION_MAIN);
        browserSelector.addCategory(Intent.CATEGORY_APP_BROWSER);
        addResolvedPackages(pm, browserSelector, pkgs);
        return pkgs;
    }

    private static void addResolvedPackages(PackageManager pm, Intent intent, Set<String> out) {
        List<ResolveInfo> list = pm.queryIntentActivities(intent, PackageManager.MATCH_ALL);
        if (list == null) return;
        for (ResolveInfo info : list) {
            if (info.activityInfo != null && info.activityInfo.packageName != null) {
                out.add(info.activityInfo.packageName);
            }
        }
    }

    private static Intent buildViewIntent(Context context, Uri uri) {
        Intent intent = new Intent(Intent.ACTION_VIEW, uri);
        if (!(context instanceof Activity)) {
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        }
        return intent;
    }

    private static boolean startSafely(Context context, Intent intent) {
        try {
            context.startActivity(intent);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }
}
