package com.hainan.trip;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;

import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeWebViewClient;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Intercepts requests to hot-updated itinerary data and offline map images on the local app origin,
 * and routes external web links to installed native Android apps before falling back to a browser.
 */
public class OverlayBridgeWebViewClient extends BridgeWebViewClient {
    private final Bridge appBridge;
    private final Context appContext;
    private final String appScheme;
    private final String appHost;

    public OverlayBridgeWebViewClient(Bridge bridge, Context context) {
        super(bridge);
        this.appBridge = bridge;
        this.appContext = context.getApplicationContext();
        Uri appUri = Uri.parse(bridge.getAppUrl());
        this.appScheme = appUri.getScheme();
        this.appHost = appUri.getHost();
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        if (request != null && request.getUrl() != null) {
            Uri url = request.getUrl();
            String scheme = url.getScheme();
            boolean isHttp = "https".equalsIgnoreCase(scheme) || "http".equalsIgnoreCase(scheme);
            boolean isOwnOrigin = appScheme != null && appScheme.equalsIgnoreCase(scheme)
                && appHost != null && appHost.equalsIgnoreCase(url.getHost());
            if (isHttp && !isOwnOrigin) {
                Context launchCtx = appBridge.getActivity() != null ? appBridge.getActivity() : appContext;
                try {
                    ExternalAppLauncher.openExternalUrl(launchCtx, url);
                } catch (ActivityNotFoundException | SecurityException ignored) {
                    // No app or browser available to handle URL.
                }
                return true;
            }
        }
        return super.shouldOverrideUrlLoading(view, request);
    }

    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
        if (request != null && request.getUrl() != null && "GET".equalsIgnoreCase(request.getMethod())) {
            Uri url = request.getUrl();
            if (appScheme != null && appScheme.equals(url.getScheme())
                && appHost != null && appHost.equals(url.getHost())) {
                File overlaid = ContentOverlayStore.resolveOverlayFile(appContext, url.getPath());
                if (overlaid != null) {
                    try {
                        String mime = mimeTypeFor(overlaid.getName());
                        String encoding = mime.startsWith("application/") || mime.startsWith("text/") ? "UTF-8" : null;
                        Map<String, String> headers = new HashMap<>();
                        headers.put("Cache-Control", "no-store");
                        headers.put("Access-Control-Allow-Origin", appScheme + "://" + appHost);
                        return new WebResourceResponse(
                            mime,
                            encoding,
                            200,
                            "OK",
                            headers,
                            new FileInputStream(overlaid)
                        );
                    } catch (FileNotFoundException ignored) {
                        // Fall back to bundled APK asset below.
                    }
                }
            }
        }
        return super.shouldInterceptRequest(view, request);
    }

    private static String mimeTypeFor(String filename) {
        String lower = filename.toLowerCase(Locale.US);
        if (lower.endsWith(".js")) return "application/javascript";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        return "application/octet-stream";
    }
}
