#!/bin/bash
set -euo pipefail
npm run ios
plutil -lint ios/App/App/Info.plist
