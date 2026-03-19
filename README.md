# ⚔️ はじめてのハクスラ — Android版

ブラウザ版「はじめてのハクスラ」を **Capacitor WebView** でAndroidアプリ化したプロジェクトです。
ゲームロジック（戦闘・ドロップ・セット装備）はすべてブラウザ版のJavaScriptをそのまま使用しています。

## 技術スタック

| 要素 | 内容 |
|---|---|
| ラッパー | [Capacitor](https://capacitorjs.com/) v6 |
| ゲーム本体 | Vanilla JavaScript (www/index.html) |
| セーブ | Capacitor Preferences (Android SharedPreferences) |
| 最低SDK | Android 8.0 (API 26) |
| ターゲットSDK | Android 14 (API 34) |

## セットアップ

### 必要な環境

- Node.js (LTS)
- Android Studio (Hedgehog 以降推奨)
- JDK 17
- Android SDK 34 + Build Tools

### 手順

```bash
# 1. 依存パッケージのインストール
npm install

# 2. WebアセットをAndroidプロジェクトに同期
npx cap sync

# 3. Android Studioで開く
npx cap open android
```

Android Studio が起動したら、エミュレータまたは実機を選択して **Run** してください。

## ビルド

### デバッグビルド（APK）

```bash
cd android
./gradlew assembleDebug
# 出力: android/app/build/outputs/apk/debug/app-debug.apk
```

### リリースビルド（Google Play用 AAB）

1. 署名キーストアを生成（初回のみ）:
   ```bash
   keytool -genkey -v -keystore hackandslash.keystore \
     -alias hackandslash -keyalg RSA -keysize 2048 -validity 10000
   ```
2. `android/app/build.gradle` に署名設定を追記
3. ビルド:
   ```bash
   cd android
   ./gradlew bundleRelease
   # 出力: android/app/build/outputs/bundle/release/app-release.aab
   ```

## プロジェクト構成

```
.
├── www/
│   └── index.html          # ゲーム本体（Android向け修正済み）
├── android/                # Androidネイティブプロジェクト
│   ├── app/
│   │   ├── build.gradle
│   │   └── src/main/
│   │       ├── AndroidManifest.xml
│   │       ├── java/com/example/hackandslash/MainActivity.java
│   │       └── res/values/
│   │           ├── strings.xml
│   │           └── styles.xml
│   ├── build.gradle
│   ├── settings.gradle
│   └── variables.gradle
├── capacitor.config.ts     # Capacitor設定
└── package.json
```

## 主な変更点（ブラウザ版からの差分）

| 変更内容 | ファイル |
|---|---|
| タッチCSS追加（タップターゲット・ハイライト無効化） | www/index.html |
| セーブ/ロードの非同期化（Capacitor Preferences対応） | www/index.html |
| バックグラウンド移行時の自動セーブ | www/index.html |
| 戻るボタンでアプリ終了 | www/index.html |
| viewport-fit=cover（ノッチ対応） | www/index.html |
| 縦画面固定・adjustPanキーボード | AndroidManifest.xml |
| ダーク背景色設定（白フラッシュ防止） | styles.xml |

## 元リポジトリ

ブラウザ版ゲームのソースコード: [junichi-honda/hackandslash](https://github.com/junichi-honda/hackandslash)
