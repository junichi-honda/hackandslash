import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.hackandslash',
  appName: 'はじめてのハクスラ',
  webDir: 'www',
  android: {
    // ゲームの背景色に合わせてWebView読み込み前の白画面を防ぐ
    backgroundColor: '#0b1220',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      backgroundColor: '#0b1220',
    },
  },
};

export default config;
