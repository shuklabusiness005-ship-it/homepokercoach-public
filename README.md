# Home Poker Coach

This repository publishes web updates for the Home Poker Coach Android app and hosts its [privacy policy](https://shuklabusiness005-ship-it.github.io/homepokercoach-public/privacy-policy.html). The app checks for updates when it opens. The ZIP files contain web assets for the installed app and cannot be installed as Android packages.

## Report an update problem

[Open an issue](https://github.com/shuklabusiness005-ship-it/homepokercoach-public/issues/new?template=update.md) with your Android version, app version and steps to reproduce the problem. Please remove player names, ledger entries and purchase details from screenshots.

## Check a release

The [update manifest](updates/latest.json) records the web version, public download URL, SHA-256 checksum and minimum native app version (`minNative`). The Android app source and signing files are maintained separately.

From the root of a checkout with Node.js 18 or newer, run

```sh
node tools/check-update.mjs
node --test tools/check-update.test.mjs
```

The first command checks the local ZIP against the manifest and exits with a nonzero status on failure. It makes no network requests. A successful check confirms the local files agree. It cannot confirm that GitHub Pages has deployed them or authenticate the publisher.

## Publish an update

1. Add the new versioned ZIP under `updates/`. Keep earlier downloads available.
2. Update all four manifest fields and run the checks above.
3. Publish the archive and manifest together. After deployment, check the [live manifest](https://shuklabusiness005-ship-it.github.io/homepokercoach-public/updates/latest.json) and verify the download on a compatible device.
