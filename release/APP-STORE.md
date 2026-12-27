# Fretwave iPhone beta handoff

Status: source preparation only. No signed archive, device validation, paid ad integration, legal clearance or App Review submission. Proposed bundle ID com.zeyis.fretwave and product name require availability checks. The current web version uses a local rule-based pitch coach and device speech. Do not market it as conversational AI or clinical care.

## Build verification

From a fresh checkout with Node 22 or newer, run `npm ci`, `npm test` and `npm run ios` once. Generated ios/ and www/ are disposable and ignored. The generator refuses to overwrite either directory. It sets iPhone only, version 1.0.0 and the Codemagic BUILD_NUMBER (local default 1). Verify the build number is unused before upload. Open ios/App/App.xcodeproj in Xcode on macOS for device testing. Check [Apple SDK requirements](https://developer.apple.com/support/upcoming-requirements/) against the build log.

## Phone-first setup

1. Enroll in the [Apple Developer Program](https://developer.apple.com/programs/enroll/) using the intended seller identity. Review agreements and enable two-factor authentication. Reserve an explicit [identifier](https://developer.apple.com/account/resources/identifiers/list) for com.zeyis.fretwave. If unavailable, change both capacitor.config.json and codemagic.yaml before building.
2. In [App Store Connect](https://appstoreconnect.apple.com/apps), add an iOS app using the same ID, English and an internal SKU such as FW-IOS-001. Check name availability. Use a private Apple team API key for signing and beta upload. Keep the .p8 file and signing credentials out of GitHub and chat.
3. In [Codemagic](https://codemagic.io/), connect Zeyis/Tuner. Set up the [App Store Connect integration and signing identities](https://docs.codemagic.io/yaml-code-signing/signing-ios/) with integration name Fretwave. Supply a matching Apple Distribution certificate with its private key and App Store profile in the team's secure signing settings. Check current plan costs before starting. Run the manual Fretwave iPhone beta workflow on main. It creates a clean Capacitor 8 project, bundles local pages and uploads a signed IPA to App Store Connect if successful. No automatic store submission or tester distribution. Check build numbers and retain the committed package-lock.json for release reproducibility. Review native project and dependency changes on each build.
4. After processing, answer export compliance truthfully, add yourself as an internal TestFlight tester, install [TestFlight](https://testflight.apple.com/) and run the checklist below. A hosted macOS builder avoids needing a local Mac. Some account setup is easier in a desktop browser.
5. Finalize the listing, select the tested build, choose a release date or manual release and use Add for Review followed by Submit for Review. See [Apple submission steps](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app).

## Listing draft

Name: Fretwave

Subtitle: Guitar tuner and vocal coach

Category: Music. Secondary category: Education.

Description: Tune your guitar, explore practice tabs and learn one sound at a time. Follow spoken guitar prompts, match pitches by ear and practice gentle humming in a comfortable range. Save your place on this device. Tuner and Tabs are free. View one silent Fretwave promotion and confirm to open practice tools for the chosen song for 24 hours. Search results do not include full arrangements. Full tab lookup opens an external service. No account or subscription required.

Review notes: Select any song, open Vocals or Learn, tap View one ad and Start my 24-hour pass. This is a static first-party promotion. No third-party ad network, paid unlock, required click-through, tracking or login. For offline review, use the bundled examples. Use Amazing Grace for a stored opening phrase. The mic is optional. Select Practice without mic to try vocal exercises without audio capture. Reference tones and imported recordings are analyzed on the device. The voice exercises provide educational feedback only.

## Required before release

- Replace the default Capacitor app icon with approved 1024 Ã— 1024 opaque brand art. Check launch art, current SDK requirements, app name, signing, display name and version. Capture real device screenshots for the required sizes. Show Tuner, guided practice, voice check and the pass disclosure. Avoid third-party covers in store screenshots unless cleared.
- Verify live [privacy](https://zeyis.github.io/Tuner/policies.html#privacy) and [support](https://zeyis.github.io/Tuner/policies.html#help) URLs in a logged-out browser. Replace the draft publisher identity with the legal operator and provide a monitored private support contact. Verify the public issue link. Review terms and privacy with counsel before release. Account for Appleâ€™s license terms. Have a qualified voice teacher or voice clinician review exercise language before making efficacy claims.
- Review distribution rights for artwork, catalog data, built-in musical material and external links. Remove or replace anything uncleared. Review Apple search API terms for artwork use in an ad-supported product. Test network requests from the native origin. Confirm that external links, file selection and permission dialogs work on the signed build.
- Complete App Privacy, content rights, age rating, advertising, contact and export questionnaires from the actual binary and network behavior. Review privacy manifests and required-reason APIs for all SDKs. No third-party ad SDK is configured. Do not enable tracking or personalized ads without a fresh review of disclosures, permission requirements and consent. Never target ads using microphone or vocal feedback.
- Test iPhone speakers, wired/Bluetooth headphones, silent mode, interruptions, denial and revocation of mic permission, real guitars and voices, pitch accuracy in noise, large text, VoiceOver, reduced motion, safe areas, device rotation, loss of network, slow catalog responses, and deleting saved data. Verify microphone indicator goes off on exit, background and rest. Verify the pitch coach does not grade its own playback.
- Test that switching songs, direct links and expiration all require a valid pass. A pass is local and checked at page render. A lesson already in progress may finish. Local storage is not fraud protection. Before selling sponsored placements, add actual sponsor agreements, reporting operations and verified completion if required. Never insert a video during practice.
- Confirm substantive on-device functionality against [App Review guidelines](https://developer.apple.com/app-store/review/guidelines/) including 4.2. A web wrapper alone does not guarantee acceptance. Resolve any permission, webview, privacy, signing or usability failures before submitting.
