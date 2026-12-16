import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const androidDir = path.join(rootDir, 'android');
const distDir = path.join(rootDir, 'dist');
const isRelease = process.argv.includes('--release');
const gradleTask = isRelease ? 'assembleRelease' : 'assembleDebug';
const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';

if (!fs.existsSync(path.join(androidDir, process.platform === 'win32' ? 'gradlew.bat' : 'gradlew'))) {
  console.error('Android project not found. Run "npx cap add android" first.');
  process.exit(1);
}

const javaCheck = spawnSync('java', ['-version'], { stdio: 'ignore', shell: process.platform === 'win32' });
if (javaCheck.status !== 0) {
  console.error('未检测到本地 Java (JDK 21) / Android SDK。');
  console.error('你可以：1) 安装 Android Studio 或 JDK 21 + Android SDK 后重试；');
  console.error('       2) 直接推送代码到 GitHub，在 Actions → "Build Android APK" 自动编译并下载 APK。');
  process.exit(1);
}

const res = spawnSync(gradlew, [gradleTask], {
  cwd: androidDir,
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

if (res.status !== 0) {
  process.exit(res.status ?? 1);
}

const apkSource = isRelease
  ? path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'release', 'app-release-unsigned.apk')
  : path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');

if (fs.existsSync(apkSource)) {
  fs.mkdirSync(distDir, { recursive: true });
  const apkName = isRelease ? 'hainan-trip-release-unsigned.apk' : 'hainan-trip-debug.apk';
  const apkTarget = path.join(distDir, apkName);
  fs.copyFileSync(apkSource, apkTarget);
  console.log(`\nAPK built successfully: ${path.relative(rootDir, apkTarget)}`);
} else {
  console.log(`\nGradle ${gradleTask} completed. Check android/app/build/outputs/apk/`);
}
