# react-native-popbrain-ads

React Native wrapper for the **Popbrain Ads** install-attribution SDK.

It wraps the native Android SDK (`com.github.popbrain-sdk:PopbrainAdsSdk`) and
exposes a small JS API to send conversion events and read the captured click id.

> **Android only.** Popbrain attribution uses the Google Play Install Referrer
> API, which exists only on Android. On iOS every method is a safe no-op, so
> shared cross-platform code does not need platform checks.

## Install

From GitHub:

```sh
npm install github:popbrain-sdk/react-native-popbrain-ads
```

Then rebuild the Android app:

```sh
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

That is it — the native module is **autolinked**. You do **not** edit
`MainApplication`, `settings.gradle`, or `build.gradle`. The library already
declares the JitPack repository and the Popbrain Android SDK dependency, and
the SDK initialises itself on app start via a `ContentProvider` (no JS needed
for install tracking).

Minimum requirements: React Native 0.71+, Android `minSdkVersion` 24+.

## Usage

```ts
import Popbrain from 'react-native-popbrain-ads';

// (Optional) turn on debug logging while integrating.
Popbrain.setLoggingEnabled(true);

// Send a conversion / custom event. Only reaches the server when the install
// carried a valid Popbrain click id; otherwise the SDK ignores it (organic).
Popbrain.trackEvent('purchase', { value: 499, currency: 'INR' });

// Read the captured click id (null for organic installs).
const clickId = await Popbrain.getClickId();

// (Optional) override the advertiser id.
Popbrain.setAdvertiserId('your-advertiser-id');
```

### API

| Method | Returns | Notes |
| --- | --- | --- |
| `trackEvent(eventName, params?)` | `void` | `eventName`: 2–40 letters/digits/underscore. `params` values must be string / number / boolean — nested objects & arrays are dropped. |
| `getClickId()` | `Promise<string \| null>` | 24-char click id, or `null` for organic installs. |
| `setAdvertiserId(id)` | `void` | Optional; defaults to the app's own value. |
| `setLoggingEnabled(enabled)` | `void` | Debug logging on/off. |

On iOS all methods are no-ops and `getClickId()` resolves to `null`.

## Play Store URL for your Popbrain campaign

The SDK captures attribution only from the Install Referrer that Google Play
passes to the app. Google Play forwards **only the `referrer` query parameter**
of your store URL — nothing else.

So your campaign's Play Store link must carry the Popbrain click id inside
`referrer`. Recommended form:

```
https://play.google.com/store/apps/details?id=com.your.app&referrer=65a1b2c3d4e5f60718293a4b
```

The `referrer` value may be:

| `referrer` value | Captured click id |
| --- | --- |
| `65a1b2c3d4e5f60718293a4b` (bare 24-hex id) | ✅ that id |
| `clickId%3D65a1b2c3d4e5f60718293a4b` (url-encoded `clickId=<id>`) | ✅ that id |
| `utm_source%3Dpopbrain%26clickId%3D65a1b2c3...` (encoded params) | ✅ the `clickId` value |
| `utm_source=google-play&utm_medium=organic` (no click id) | — organic, no report |

Rules for the `referrer` value:

- It must contain a **24-character hexadecimal** Popbrain click id (bare, or as
  `clickId=<id>` / `click_id=<id>`).
- **URL-encode** it in the store URL (`=` → `%3D`, `&` → `%26`).
- Max 20 extra key/value pairs; keys ≤ 60 chars, values ≤ 400 chars.

Without a valid click id the install is treated as **organic** and nothing is
sent to the server.

## License

MIT
