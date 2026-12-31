package com.hainan.trip;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.widget.Toast;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MapLauncher")
public class MapLauncherPlugin extends Plugin {
    @PluginMethod
    public void open(PluginCall call) {
        String appUrl = call.getString("appUrl");
        String webUrl = call.getString("webUrl");
        if (appUrl == null || webUrl == null) {
            call.reject("Missing map URL");
            return;
        }

        Uri appUri = Uri.parse(appUrl);
        Uri webUri = Uri.parse(webUrl);
        String scheme = appUri.getScheme();
        boolean baidu = "baidumap".equals(scheme) && "api.map.baidu.com".equals(webUri.getHost());
        boolean amap = ("amapuri".equals(scheme) || "androidamap".equals(scheme))
            && "uri.amap.com".equals(webUri.getHost());
        if ((!baidu && !amap) || !"https".equals(webUri.getScheme())) {
            call.reject("Invalid map URL");
            return;
        }

        String preferredPkg = ExternalAppRouter.preferredPackageForScheme(scheme);
        if (ExternalAppLauncher.tryStartUri(getActivity(), appUri, preferredPkg)) {
            call.resolve();
            return;
        }

        try {
            getActivity().startActivity(new Intent(Intent.ACTION_VIEW, webUri));
            getActivity().runOnUiThread(() ->
                Toast.makeText(getContext(), "未找到地图 App，已打开网页版", Toast.LENGTH_LONG).show()
            );
            call.resolve();
        } catch (ActivityNotFoundException | SecurityException fallbackError) {
            call.reject("Unable to open map website", fallbackError);
        }
    }

    @PluginMethod
    public void openExternal(PluginCall call) {
        String rawUrl = call.getString("url");
        if (rawUrl == null || rawUrl.trim().isEmpty()) {
            call.reject("Missing external URL");
            return;
        }

        Uri webUri = Uri.parse(rawUrl.trim());
        String scheme = webUri.getScheme();
        if (!"https".equalsIgnoreCase(scheme) && !"http".equalsIgnoreCase(scheme)) {
            call.reject("Only http/https external URLs are supported");
            return;
        }

        try {
            ExternalAppLauncher.Outcome outcome = ExternalAppLauncher.openExternalUrl(getActivity(), webUri);
            JSObject ret = new JSObject();
            ret.put("openedWith", outcome.name().toLowerCase(java.util.Locale.US));
            call.resolve(ret);
        } catch (ActivityNotFoundException | SecurityException e) {
            call.reject("Unable to open external link", e);
        }
    }
}
