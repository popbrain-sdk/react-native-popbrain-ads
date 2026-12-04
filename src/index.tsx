import { NativeModules, Platform } from 'react-native';

const LINKING_ERROR =
  `The package 'react-native-popbrain-ads' doesn't seem to be linked. Make sure:\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

// The native module is named "Popbrain" on both platforms.
// On iOS it is a no-op stub (the SDK is Android-only), so calls are safe.
const Popbrain = NativeModules.Popbrain
  ? NativeModules.Popbrain
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

export type EventParams = Record<string, string | number | boolean>;

/**
 * Send a conversion / custom event to Popbrain.
 * Only runs attribution when the install carried a valid Popbrain clickId.
 * Nested objects / arrays in `params` are ignored by the native SDK.
 */
export function trackEvent(eventName: string, params?: EventParams): void {
  if (Platform.OS !== 'android') return;
  Popbrain.trackEvent(eventName, params ?? null);
}

/** Resolve the captured install clickId, or null if the install was organic. */
export function getClickId(): Promise<string | null> {
  if (Platform.OS !== 'android') return Promise.resolve(null);
  return Popbrain.getClickId();
}

/**
 * Manually set attribution when the clickId does not come from the Play
 * Install Referrer (e.g. a deferred deep link or your own attribution).
 * clickId must be a 24-char Popbrain click id; invalid ids are ignored.
 * Any events queued before this are flushed once a valid clickId is set.
 */
export function initAnalytics(clickId: string, advertiserId?: string): void {
  if (Platform.OS !== 'android') return;
  Popbrain.initAnalytics(clickId, advertiserId ?? null);
}

/** Override the advertiser id (optional; defaults to the app's own value). */
export function setAdvertiserId(advertiserId: string): void {
  if (Platform.OS !== 'android') return;
  Popbrain.setAdvertiserId(advertiserId);
}

/** Turn SDK debug logging on/off. */
export function setLoggingEnabled(enabled: boolean): void {
  if (Platform.OS !== 'android') return;
  Popbrain.setLoggingEnabled(enabled);
}

export default {
  trackEvent,
  getClickId,
  initAnalytics,
  setAdvertiserId,
  setLoggingEnabled,
};
