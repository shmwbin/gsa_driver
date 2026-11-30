const fs = require('fs');
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

if (fs.existsSync(manifestPath)) {
  let data = fs.readFileSync(manifestPath, 'utf8');

  const permissions = `
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_LOCATION" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.WAKE_LOCK" />
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.SYSTEM_ALERT_WINDOW" />
    <uses-permission android:name="android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS" />
`;

  if (!data.includes('SYSTEM_ALERT_WINDOW')) {
    data = data.replace('<application', permissions + '\n    <application');
  }

  data = data.replace(
    '<activity',
    '<activity android:keepScreenOn="true" android:showWhenLocked="true" android:turnScreenOn="true"'
  );

  fs.writeFileSync(manifestPath, data, 'utf8');
  console.log('Manifest injected successfully for GSA Driver!');
} else {
  console.log('AndroidManifest.xml not found!');
}
