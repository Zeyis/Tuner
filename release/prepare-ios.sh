#!/bin/bash
set -euo pipefail
# Run on a clean macOS checkout. Keep the native project disposable.
test ! -e ios || { echo 'Use a clean checkout to protect your iOS project.'; exit 1; }
mkdir -p www
cp index.html policies.html www/
npm init -y >/dev/null
npm install --save-exact @capacitor/core@8 @capacitor/ios@8 @capacitor/cli@8
printf '%s\n' '{"appId":"com.zeyis.fretwave","appName":"Fretwave","webDir":"www"}' >capacitor.config.json
npx cap add ios
npx cap sync ios
pl=ios/App/App/Info.plist
/usr/libexec/PlistBuddy -c 'Add :NSMicrophoneUsageDescription string Fretwave checks guitar and singing pitch on this device during practice.' "$pl"
/usr/libexec/PlistBuddy -c 'Add :NSPhotoLibraryUsageDescription string Choose a cover for your practice library.' "$pl"
sed -i '' -E "s/CURRENT_PROJECT_VERSION = [^;]+;/CURRENT_PROJECT_VERSION = ${BUILD_NUMBER:-1};/g;s/TARGETED_DEVICE_FAMILY = [^;]+;/TARGETED_DEVICE_FAMILY = 1;/g" ios/App/App.xcodeproj/project.pbxproj
plutil -lint "$pl"
