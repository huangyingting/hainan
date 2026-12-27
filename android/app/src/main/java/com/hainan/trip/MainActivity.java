package com.hainan.trip;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        ContentOverlayStore.clearIfApkUpgraded(this);
        registerPlugin(MapLauncherPlugin.class);
        registerPlugin(AppUpdaterPlugin.class);
        super.onCreate(savedInstanceState);
        if (this.bridge != null) {
            this.bridge.setWebViewClient(new OverlayBridgeWebViewClient(this.bridge, this));
            if (ContentOverlayStore.hasActiveOverlay(this)) {
                this.bridge.getWebView().stopLoading();
                this.bridge.getWebView().loadUrl(this.bridge.getAppUrl());
            }
        }
    }
}
