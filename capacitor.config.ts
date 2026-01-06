import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.openspecchat.datingapp',
  appName: '蓝色交友',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;

