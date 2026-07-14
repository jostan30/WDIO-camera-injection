# WebdriverIO Camera Injection Test — BrowserStack

This project demonstrates how to use **BrowserStack's camera injection** feature with WebdriverIO (WDIO) to inject a custom QR code video as the camera feed when testing a QR code scanner website.

## What it tests

- **URL:** https://www.the-qrcode-generator.com/scan
- **Flow:** Navigates to the QR scanner, dismisses the app download prompt, activates the webcam scanner, and verifies the camera feed (video element) is active with the injected QR code video.

## Prerequisites

- Node.js 18+
- A BrowserStack account with Automate access
- `ffmpeg` (to convert a PNG to MP4 for camera injection)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Prepare your camera injection video (IOS) :**

   Convert a QR code PNG to MP4 using ffmpeg:
   ```bash
   ffmpeg -loop 1 -i QR_Browserstack.png -c:v libx264 -t 10 -pix_fmt yuv420p -vf "scale=640:640" qr_video.mp4 -y
   ```

3. **Upload the video to BrowserStack:**
   ```bash
   curl -u "YOUR_USERNAME:YOUR_ACCESS_KEY" \
     -X POST "https://api-cloud.browserstack.com/automate/upload-media" \
     -F "file=@qr_video.mp4" \
     -F "custom_id=qr_camera_web"
   ```
   Copy the returned `media_url` (e.g. `media://abc123...`).

4. **Update `wdio.conf.js`** with your BrowserStack credentials and the media URL:
   ```js
   user: 'YOUR_USERNAME',
   key: 'YOUR_ACCESS_KEY',
   // inside bstack:options:
   cameraInjection: true,
   cameraInjectionUrl: 'media://YOUR_MEDIA_URL'
   ```

## Run the test

```bash
npm test
```

## Project structure

```
camera-injection/
├── test/
│   └── specs/
│       └── webqr.camera.spec.js   # Test spec
├── wdio.conf.js                   # WDIO + BrowserStack config
├── package.json
├── .gitignore
└── README.md
```

## Key BrowserStack capabilities

| Capability | Value | Description |
|---|---|---|
| `cameraInjection` | `true` | Enables camera injection |
| `cameraInjectionUrl` | `media://...` | URL of the uploaded video file |
| `--use-fake-ui-for-media-stream` | Chrome flag | Auto-grants camera permission |
| `--use-fake-device-for-media-stream` | Chrome flag | Uses fake device for media |

## BrowserStack docs

- [Camera Injection](https://www.browserstack.com/docs/automate/selenium/camera-injection)
- [BrowserStack Automate](https://www.browserstack.com/docs/automate/selenium)