(() => {
  const isAndroidNative = () =>
    !!window.Capacitor?.isNativePlatform?.()
    && window.Capacitor.getPlatform?.() === 'android'
    && !!window.Capacitor.Plugins?.AppUpdater;

  const CHECK_TS_KEY = 'hainan_apk_last_check_v1';
  const DISMISSED_VER_KEY = 'hainan_apk_dismissed_ver_v1';
  const AUTO_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;

  function fmtBytes(n) {
    if (!n || n <= 0) return '';
    if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function fmtTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false });
  }

  function initAndroidUpdater() {
    if (!isAndroidNative()) return;
    const updater = window.Capacitor.Plugins.AppUpdater;

    document.querySelectorAll('[data-android-only]').forEach(el => { el.hidden = false; });

    const dialog = document.getElementById('update-dialog');
    const toast = document.getElementById('update-toast');
    const toastText = document.getElementById('update-toast-text');
    const toastAction = document.getElementById('update-toast-action');
    const toastClose = document.getElementById('update-toast-close');

    const elAppVer = document.getElementById('upd-app-version');
    const elContentVer = document.getElementById('upd-content-version');
    const elContentMsg = document.getElementById('upd-content-msg');
    const elApkMsg = document.getElementById('upd-apk-msg');
    const elApkNotes = document.getElementById('upd-apk-notes');
    const elProgressWrap = document.getElementById('upd-progress-wrap');
    const elProgressBar = document.getElementById('upd-progress-bar');
    const elProgressText = document.getElementById('upd-progress-text');

    const btnSyncContent = document.getElementById('upd-sync-content');
    const btnReloadContent = document.getElementById('upd-reload-content');
    const btnResetContent = document.getElementById('upd-reset-content');
    const btnCheckApk = document.getElementById('upd-check-apk');
    const btnDownloadApk = document.getElementById('upd-download-apk');
    const btnInstallApk = document.getElementById('upd-install-apk');
    const btnBrowserApk = document.getElementById('upd-browser-apk');
    const sheetMeta = document.getElementById('sheet-update-meta');
    const checklistVer = document.getElementById('checklist-app-version');

    let latestApkInfo = null;
    let toastHandler = null;

    function showToast(text, actionLabel, onAction) {
      if (!toast) return;
      toastText.textContent = text;
      toastHandler = onAction || null;
      if (actionLabel && onAction) {
        toastAction.textContent = actionLabel;
        toastAction.hidden = false;
      } else {
        toastAction.hidden = true;
      }
      toast.hidden = false;
    }

    toastAction?.addEventListener('click', () => {
      toast.hidden = true;
      if (toastHandler) toastHandler();
    });
    toastClose?.addEventListener('click', () => { toast.hidden = true; });

    async function refreshState() {
      try {
        const st = await updater.getAppState();
        const verLabel = `v${st.versionName}`;
        const srcLabel = st.contentSource === 'overlay' ? '在线热更新' : '安装包内置';
        const timeStr = fmtTime(st.contentGeneratedAt);
        const contentLabel = `${srcLabel} · ${st.contentVersion}${timeStr ? `（${timeStr}）` : ''}`;
        if (elAppVer) elAppVer.textContent = verLabel;
        if (elContentVer) elContentVer.textContent = contentLabel;
        if (sheetMeta) sheetMeta.textContent = `当前 ${verLabel} · 检查安装包与行程热更新`;
        if (checklistVer) checklistVer.textContent = `当前版本 ${verLabel}（行程数据：${srcLabel}）`;
        if (btnResetContent) btnResetContent.hidden = st.contentSource !== 'overlay';
        if (btnInstallApk && st.hasDownloadedApk && latestApkInfo?.hasUpdate) {
          btnInstallApk.hidden = false;
        }
        return st;
      } catch (err) {
        console.error('读取版本信息失败', err);
        return null;
      }
    }

    function renderApkInfo(info) {
      latestApkInfo = info;
      if (!info) return;
      if (info.hasUpdate) {
        const sizeStr = fmtBytes(info.apkSize);
        elApkMsg.textContent = `发现新版本 v${info.latestVersion}${sizeStr ? `（约 ${sizeStr}）` : ''}，支持保留数据直接覆盖安装。`;
        elApkNotes.textContent = (info.notes || '').replace(/[#*`]/g, '').trim() || '包含最新行程与功能优化。';
        elApkNotes.hidden = false;
        btnDownloadApk.hidden = false;
        btnDownloadApk.disabled = false;
        btnDownloadApk.textContent = 'App 内下载并安装';
        btnBrowserApk.hidden = false;
      } else {
        elApkMsg.textContent = `当前已是最新版（v${info.currentVersion}）。`;
        elApkNotes.hidden = true;
        btnDownloadApk.hidden = true;
        btnInstallApk.hidden = true;
        btnBrowserApk.hidden = true;
      }
    }

    async function runContentSync({ silent = false } = {}) {
      if (!silent) {
        btnSyncContent.disabled = true;
        elContentMsg.textContent = '正在从线上检查最新行程数据…';
      }
      try {
        const res = await updater.syncContent();
        await refreshState();
        if (res.updated) {
          const msg = res.changedCount > 0
            ? `已同步 ${res.changedCount} 项最新行程与地图数据，刷新后生效。`
            : '行程数据已更新，刷新后生效。';
          if (elContentMsg) elContentMsg.textContent = msg;
          if (btnReloadContent) btnReloadContent.hidden = false;
          if (silent) {
            showToast('行程数据已自动更新，点击刷新查看最新安排', '立即刷新', () => location.reload());
          }
        } else if (!silent && elContentMsg) {
          elContentMsg.textContent = `行程数据已是最新（${res.version}）。`;
        }
        return res;
      } catch (err) {
        if (!silent && elContentMsg) {
          elContentMsg.textContent = `同步失败，请确认网络畅通后重试（${err?.message || '网络异常'}）。`;
        }
        return null;
      } finally {
        if (!silent) btnSyncContent.disabled = false;
      }
    }

    async function runApkCheck({ silent = false } = {}) {
      if (!silent) {
        btnCheckApk.disabled = true;
        elApkMsg.textContent = '正在检查 GitHub 最新版本…';
      }
      try {
        const info = await updater.checkApkUpdate();
        localStorage.setItem(CHECK_TS_KEY, String(Date.now()));
        renderApkInfo(info);
        if (silent && info.hasUpdate) {
          const dismissed = localStorage.getItem(DISMISSED_VER_KEY);
          if (dismissed !== info.latestVersion) {
            showToast(`发现安卓新版 v${info.latestVersion}，支持一键覆盖更新`, '查看更新', () => {
              openUpdateDialog(false);
            });
          }
        }
        return info;
      } catch (err) {
        if (!silent && elApkMsg) {
          elApkMsg.textContent = '检查失败（国内直连 GitHub 偶尔超时），可稍后重试或用浏览器查看发布页。';
          btnBrowserApk.hidden = false;
        }
        return null;
      } finally {
        if (!silent) btnCheckApk.disabled = false;
      }
    }

    updater.addListener?.('apkDownloadProgress', data => {
      if (!elProgressWrap) return;
      elProgressWrap.hidden = false;
      const pct = typeof data.percent === 'number' && data.percent >= 0 ? data.percent : null;
      if (pct !== null) {
        elProgressBar.value = pct;
        elProgressBar.max = 100;
        const detail = data.totalBytes > 0 ? `（${fmtBytes(data.downloadedBytes)} / ${fmtBytes(data.totalBytes)}）` : '';
        elProgressText.textContent = `正在下载安装包：${pct}% ${detail}`;
      } else {
        elProgressBar.removeAttribute('value');
        elProgressText.textContent = `正在下载安装包：已接收 ${fmtBytes(data.downloadedBytes)}`;
      }
    });

    btnSyncContent?.addEventListener('click', () => runContentSync({ silent: false }));
    btnReloadContent?.addEventListener('click', () => location.reload());
    btnResetContent?.addEventListener('click', async () => {
      try {
        await updater.resetContentOverlay();
        await refreshState();
        elContentMsg.textContent = '已恢复安装包内置行程数据，请刷新生效。';
        btnReloadContent.hidden = false;
      } catch (err) {
        elContentMsg.textContent = `恢复失败：${err?.message || err}`;
      }
    });

    btnCheckApk?.addEventListener('click', () => runApkCheck({ silent: false }));

    btnDownloadApk?.addEventListener('click', async () => {
      if (!latestApkInfo?.downloadUrl) return;
      btnDownloadApk.disabled = true;
      btnDownloadApk.textContent = '正在下载…';
      elProgressWrap.hidden = false;
      elProgressBar.value = 0;
      elProgressText.textContent = '正在连接下载服务器…';
      try {
        const res = await updater.downloadAndInstallApk({
          downloadUrl: latestApkInfo.downloadUrl,
          sha256: latestApkInfo.apkSha256 || ''
        });
        elProgressBar.value = 100;
        if (res.status === 'needs_permission') {
          elProgressText.textContent = '下载完成！请开启「允许安装未知应用」权限后返回，再点「继续安装」。';
          btnInstallApk.hidden = false;
          btnDownloadApk.hidden = true;
        } else {
          elProgressText.textContent = '下载完成，已唤起安卓系统安装界面。';
          btnInstallApk.hidden = false;
          btnDownloadApk.disabled = false;
          btnDownloadApk.textContent = '重新下载';
        }
      } catch (err) {
        elProgressWrap.hidden = true;
        elApkMsg.textContent = `App 内下载失败（${err?.message || '网络波动'}），可点击下方「浏览器打开下载」完成更新。`;
        btnDownloadApk.disabled = false;
        btnDownloadApk.textContent = '重试下载';
        btnBrowserApk.hidden = false;
      }
    });

    btnInstallApk?.addEventListener('click', async () => {
      try {
        const res = await updater.installDownloadedApk();
        if (res.status === 'needs_permission') {
          elApkMsg.textContent = '仍需开启「允许安装未知应用」权限，已为你打开系统设置。';
        } else {
          elApkMsg.textContent = '已唤起系统安装界面，请按提示完成升级。';
        }
      } catch (err) {
        elApkMsg.textContent = `启动安装失败：${err?.message || err}`;
      }
    });

    btnBrowserApk?.addEventListener('click', () => {
      const url = latestApkInfo?.downloadUrl || latestApkInfo?.releaseUrl || 'https://github.com/huangyingting/hainan/releases/latest';
      updater.openReleasePage({ url }).catch(err => {
        elApkMsg.textContent = `无法打开浏览器：${err?.message || err}`;
      });
    });

    dialog?.addEventListener('close', () => {
      if (latestApkInfo?.hasUpdate) {
        localStorage.setItem(DISMISSED_VER_KEY, latestApkInfo.latestVersion);
      }
    });

    async function openUpdateDialog(autoRun = true) {
      if (!dialog) return;
      await refreshState();
      if (!dialog.open) dialog.showModal();
      if (autoRun && navigator.onLine) {
        runContentSync({ silent: false });
        runApkCheck({ silent: false });
      }
    }

    window.openUpdateDialog = () => openUpdateDialog(true);
    document.getElementById('checklist-open-update')?.addEventListener('click', () => openUpdateDialog(true));

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && dialog?.open) refreshState();
    });

    // Startup silent checks (non-blocking)
    refreshState();
    setTimeout(() => {
      if (!navigator.onLine) return;
      runContentSync({ silent: true });
      const lastTs = Number(localStorage.getItem(CHECK_TS_KEY) || '0');
      if (!lastTs || Date.now() - lastTs >= AUTO_CHECK_INTERVAL_MS) {
        runApkCheck({ silent: true });
      }
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAndroidUpdater);
  } else {
    initAndroidUpdater();
  }
})();
