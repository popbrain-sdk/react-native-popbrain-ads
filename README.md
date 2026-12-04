# react-native-popbrain-ads

React Native wrapper for the **Popbrain Ads** install-attribution SDK.

It wraps the native Android SDK (`com.github.popbrain-sdk:PopbrainAdsSdk`) and
exposes a small JS API to send conversion events and read the captured click id.

> **Android only.** Popbrain attribution uses the Google Play Install Referrer
> API, which exists only on Android. On iOS every method is a safe no-op, so
> shared cross-platform code does not need platform checks.

## Install

```sh
npm install react-native-popbrain-ads
```

Or from GitHub (pin a tag):

```sh
npm install github:popbrain-sdk/react-native-popbrain-ads#3.0.3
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

// (Optional) manual attribution — when the clickId does NOT come from the
// Play Install Referrer (e.g. a deferred deep link or your own attribution).
Popbrain.initAnalytics('65a1b2c3d4e5f60718293a4b', 'your-advertiser-id');
```

### API

| Method | Returns | Notes |
| --- | --- | --- |
| `trackEvent(eventName, params?)` | `void` | `eventName`: 2–40 letters/digits/underscore. `params` values must be string / number / boolean — nested objects & arrays are dropped. |
| `getClickId()` | `Promise<string \| null>` | 24-char click id, or `null` for organic installs. |
| `initAnalytics(clickId, advertiserId?)` | `void` | Manually set attribution when the clickId is not from the Play Install Referrer. `clickId` must be 24-char; invalid ids are ignored. Flushes any queued events. |
| `setAdvertiserId(id)` | `void` | Optional; defaults to the app's own value. |
| `setLoggingEnabled(enabled)` | `void` | Debug logging on/off. |

On iOS all methods are no-ops and `getClickId()` resolves to `null`.

## Play Store URL for your Popbrain campaign

The SDK attributes an install only if the Popbrain `clickId` reaches the app.
Google Play forwards **only the `referrer` parameter** of the store link, so your
campaign's target URL must carry a `referrer`. **Popbrain injects the `clickId`
into it on every click — you do not hardcode it.**

Recommended target URL (replace the package name):

```
https://play.google.com/store/apps/details?id=com.your.app&referrer=utm_source%3Dpopbrain
```

After a click, Popbrain turns it into
`...&referrer=utm_source%3Dpopbrain%26utm_clickId%3D<clickId>%26clickId%3D<clickId>`,
and the app receives `utm_source=popbrain&utm_clickId=<clickId>&clickId=<clickId>`.

| Target URL `referrer` | App receives | Counted |
| --- | --- | --- |
| `utm_source%3Dpopbrain` | `utm_source=popbrain&clickId=…` | ✅ Yes (recommended) |
| `clickId%3D{CLICK_ID}` (url-encoded `clickId=<id>`) | `clickId=…` | ✅ Yes |
| `{CLICK_ID}` (bare 24-hex id) | the bare clickId | ✅ Yes |
| (no `referrer`) | `utm_source=google-play&utm_medium=organic` | ❌ No — looks organic |
| `market://…`, a short link or your own redirect | `referrer` usually lost | ❌ Not supported |

Rules for the `referrer` value:

- **URL-encode** it: write `=` as `%3D` and `&` as `%26`, else Play cuts the value
  at the first `&` and drops the rest.
- Don't hardcode your own `clickId` / `click_id` / `utm_clickId` — Popbrain sets them.
- At most 20 extra key/value pairs; keys ≤ 60 chars, values ≤ 400 chars.

Without a valid click id the install is treated as **organic** and nothing is
sent to the server.

## License

MIT
