# Expo Android: a restarted activity mounts the new React tree before the old one unmounts

`create-expo-app --template blank-typescript`, with only `App.tsx` changed. It logs `mount N` and `unmount N`.

```sh
npm install
npx expo prebuild -p android
cd android && ./gradlew :app:assembleRelease && cd ..
adb install -r android/app/build/outputs/apk/release/app-release.apk
adb shell monkey -p com.chocky335.restartorder -c android.intent.category.LAUNCHER 1

adb shell wm density 320   # restarts the activity, same as Settings > Display size
adb shell wm density reset
adb logcat -d | grep -E "ReactNativeJS.*mount|BridgelessReact.*(start|stop)Surface.*Execute"
```

Expected after the first change: `unmount 1`, `mount 2`.

Actual: `mount 2`, `unmount 1`.
