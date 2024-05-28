# RASPBERRY PI Anzeige

## System Information
- **Hostname:** foyer-anzeige
- **User:** daily
- **Model:** Raspberry 4 Model B Rev 1.5
- **OS:** Raspberry Pi OS [Debian GNU/Linux 12 (Bookworm)]

## Features
- **Autostart:** Chromium and [http://anzeige2.swt.w-hs.de/](http://anzeige2.swt.w-hs.de/)
- **Ports:** Not locked
- **SSH:** Activated for the user `daily`

## Kiosk Mode Setup

### Using `raspi-config`
1. Run `sudo raspi-config`
2. Navigate to `System Options > Boot / Auto Login > B4 Desktop Autologin Desktop GUI`

### Autostart Configuration
1. Edit the Wayfire configuration file:
    ```sh
    sudo nano ~/.config/wayfire.ini
    ```
2. Add the following section:
    ```ini
    [autostart]
    panel = wfrespawn wf-panel-pi
    background = wfrespawn pcmanfm --desktop --profile LXDE-pi
    xdg-autostart = lxsession-xdg-autostart
    chromium = chromium-browser http://anzeige2.swt.w-hs.de/ --kiosk --noerrdialogs --disable-infobars --no-first-run --ozone-platform=wayland --enable-features=OverlayScrollbar --start-maximized
    screensaver = false
    dpms = false
    ```

### Chromium Browser Flags
- `--noerrdialogs`
    - Suppresses error messages.
- `--disable-infobars`
    - Disables notification infobars.
- `--no-first-run`
    - Skips the first-run setup experience that typically appears when launching for the first time.
- `--ozone-platform=wayland`
    - Uses a Wayland-compatible Ozone platform.
- `--enable-features=OverlayScrollbar`
    - Scrollbars appear only when necessary and overlay content instead of using a dedicated scroll gutter.
- `--start-maximized`
    - Starts the browser in maximized fullscreen mode.
