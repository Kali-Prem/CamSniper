<div align="center">

<img src="Images/camsniper-logo.png" alt="CamSniper Logo" width="680" />

# CamSniper v1.0

**Advanced Webcam & Location Capture Tool for Red Teams**

[![Python](https://img.shields.io/badge/Python-3.8%2B-blue?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Flask](https://img.shields.io/badge/Flask-3.1%2B-black?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com)
[![Flask-SocketIO](https://img.shields.io/badge/Flask--SocketIO-5.3%2B-purple?style=for-the-badge)](https://flask-socketio.readthedocs.io)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Linux%20%7C%20macOS-lightgrey?style=for-the-badge&logo=linux&logoColor=white)](https://github.com)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)]()

> **⚠️ FOR AUTHORIZED PENETRATION TESTING ONLY**  
> **⚠️ FOR EDUCATIONAL PURPOSES ONLY**  
> Always obtain explicit written permission before using this tool against any target.  
> Unauthorized use is illegal and unethical.

---

</div>

### Terminal — camsniper-terminal-interface.png

![CamSniper Terminal Interface](Images/camsniper-terminal-interface.png)




## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [⚙️ Auto-Installer](#-auto-installer)
- [🎭 Simulation Templates](#-simulation-templates)
- [📍 Exact vs Approximate Location](#-exact-vs-approximate-location)
- [📦 Requirements](#-requirements)
- [🚀 Installation](#-installation)
- [💻 Usage](#-usage)
- [🖥️ Web Dashboard](#-web-dashboard)
- [📸 Captured Data](#-captured-data)
- [🖼️ Screenshots](#-screenshots)
- [🔧 Troubleshooting](#-troubleshooting)
- [🛡️ Ethical Usage Guidelines](#-ethical-usage-guidelines)
- [⚠️ Legal Disclaimer](#-legal-disclaimer)
- [⚖️ License & Credits](#-license--credits)

---

## 🎯 Overview

**CamSniper** is a professional-grade webcam & location phishing simulation tool built for **authorized red team engagements and penetration testing**. It deploys convincing phishing pages that capture:

- 📷 **Webcam photos** (front & back camera, continuously)
- 📍 **Exact GPS coordinates** with Google Maps link
- 🌐 **IP address** with full geolocation (country, city, ISP)
- 🖥️ **Device fingerprint** (OS, browser, screen, hardware info)
- 🔋 **Battery status**, connection type, timezone

All data is displayed in **real-time** via a modern web dashboard and a rich terminal monitor.

---

## ✨ Features

- **⚙️ Built-in Auto-Installer**: Zero manual setup — `camsniper.sh` automatically checks and installs Python packages, `ngrok`, and `cloudflared` for your OS and architecture.
- **🎭 6 Interactive Templates**: Realistic front-end templates (including customizable Festival Wishes with user-defined festival names).
- **📍 Exact GPS + IP Fallback**: Uses `navigator.geolocation` with `enableHighAccuracy: true`, retries, `watchPosition`, and automatic IP geolocation fallback.
- **📷 Dual-Camera Support**: Supports front and back camera capture depending on the selected template.
- **🔋 OS, Browser & Battery Telemetry**: Automatically extracts exact OS version (including Windows 11/Android via User-Agent Client Hints), browser & version, device model, and live battery level + charging status (`navigator.getBattery()`).
- **🖥️ Real-Time Web Dashboard**: Live Socket.IO dashboard at `http://localhost:8080/dashboard` with device info, OS/browser/battery details, photos, and clickable Google Maps links.
- **📟 Rich Terminal Monitor**: Live terminal activity feed alongside the web dashboard.
- **🌐 Flexible Tunneling**: Built-in support for **Ngrok**, **Cloudflared**, or **LAN-only** mode.

---

## ⚙️ Auto-Installer

CamSniper includes a **fully automated dependency & tunnel installer** inside `camsniper.sh`:

| Component | Auto-Install Behavior |
|---|---|
| **Python Packages** | Automatically checks for `flask`, `flask-socketio`, `requests`, `colorama`, and `rich`, and installs any missing packages via `pip3`. |
| **OS & Architecture Detection** | Automatically detects Linux/macOS and `amd64`, `arm64`, `arm`, or `386` architectures. |
| **Ngrok** | Automatically downloads, extracts, and installs `ngrok` to `/usr/local/bin` (or `~/.local/bin`) if not found, and prompts for your authtoken if unconfigured. |
| **Cloudflared** | Automatically downloads and installs `cloudflared` to `/usr/local/bin` (or `~/.local/bin`) when selected, with no account required. |

> 💡 You only need `bash`, `python3`, `pip3`, and `curl` (or `wget`) — everything else is handled automatically on first launch.

---

## 🎭 Simulation Templates

| # | Template | Lure | Camera Used |
|---|----------|------|-------------|
| 1 | 📹 **Online Meeting** | Google Meet clone | Front |
| 2 | 📺 **YouTube Live TV** | Age verification popup | Front |
| 3 | 🎉 **Festival Wishes** | "Take a celebration selfie" | Front |
| 4 | 📱 **QR Scanner** | Camera scanner app | Back + Front |
| 5 | 🔒 **Security Verify** | Facebook-style ID verification | Front |
| 6 | 💬 **Video Chat** | Social video chat | Front |

---

## 📍 Exact vs Approximate Location

### 🚫 Other Tools
Most phishing tools capture **fake or approximate location** based only on IP geolocation, which can be hundreds of kilometers away from the actual target location.

### ✅ CamSniper
CamSniper captures **EXACT GPS location** using the browser's `navigator.geolocation` API with `enableHighAccuracy: true`. It:
- Retries GPS capture up to 3 times
- Falls back to `watchPosition` for continuous tracking
- Falls back to IP geolocation only if GPS is completely denied
- Detects and flags suspicious/fake locations (GPS vs IP distance > 200km)
- Provides clickable Google Maps links in the dashboard

> **When the target allows location permission, CamSniper captures the exact GPS coordinates — not an IP-based approximation.**


---

## 📦 Requirements

```bash
pip3 install flask flask-socketio requests colorama rich
```

Or install from `requirements.txt`:
```bash
pip3 install -r requirements.txt
```

---

## 🚀 Installation

No manual dependency or tunnel setup is required — the built-in **auto-installer** handles Python packages, `ngrok`, and `cloudflared` automatically when you run `./camsniper.sh`.

```bash
# Clone the repository
git clone https://github.com/Kali-Prem/CamSniper.git
cd CamSniper

# Make the launcher executable
chmod +x camsniper.sh

# Run the tool (auto-installs dependencies & tunnels as needed)
./camsniper.sh
```

---

## 💻 Usage

1. Run the launcher:
   ```bash
   ./camsniper.sh
   ```

2. Select a phishing template (1-6)
3. If you select **Festival**, enter a custom festival name (e.g., Diwali, Holi, Eid, Christmas)
4. Select a tunnel method:
   - **[1] Ngrok** (Recommended — auto-installs ngrok & prompts for authtoken if needed, provides HTTPS for camera/location access)
   - **[2] Cloudflared** (Cloudflare quick tunnel — auto-installs cloudflared if needed, no account required)
   - **[3] LAN only** (Local network only)
5. Share the generated phishing URL with the authorized target
6. Monitor captures in real-time via the dashboard or terminal monitor

---

## 🖥️ Web Dashboard

Access the real-time dashboard at: `http://localhost:8080/dashboard`

The dashboard displays:
- 🔗 New connections with IP & geolocation
- 📍 GPS locations with clickable Google Maps links
- 📷 Captured webcam photos
- 🖥️ Device fingerprint information
- 📊 Real-time statistics

## 🖼️ Screenshots

### Terminal Interface
![CamSniper Terminal Interface](Images/camsniper-terminal-interface.png)

### Web Dashboard
![CamSniper Dashboard Thumbnail](Images/dashboard-thumbnail.png)

---

## 📸 Captured Data

All captured data is stored in the `captures/` directory:

```
captures/
├── photos/     ← Captured webcam JPEGs
└── data/       ← Session JSON files
```

Logs are saved to:
```
logs/
└── captures.jsonl  ← Event log (JSON Lines)
```
---

## 🔧 Troubleshooting

### Server won't start
```bash
# Check if port is already in use
lsof -i :8080

# Kill existing process
pkill -f server.py
```

### ngrok URL not detected
```bash
# Check ngrok is running and authenticated
ngrok http 8080

# Visit http://localhost:4040 to see the URL
```

### Camera not working on target
- HTTPS is required for camera access in modern browsers
- Ensure you're using **ngrok** (provides HTTPS) not LAN mode
- Target must click "Allow" on browser camera permission prompt

### Location not captured
- Target must click "Allow" on browser location permission prompt
- GPS requires HTTPS (use ngrok, not localhost)
- If GPS is denied, CamSniper falls back to IP geolocation

### Python module not found
```bash
pip3 install flask flask-socketio requests colorama rich --upgrade
```

---

## 🛡️ Ethical Usage Guidelines

This tool is designed for **legitimate security professionals** engaged in authorized testing:

✅ **Allowed:**
- Authorized penetration testing with signed scope-of-work
- Red team engagements with client written permission
- Security awareness training within your own organization
- CTF (Capture The Flag) competitions
- Research on your own devices

❌ **Prohibited:**
- Testing against systems/individuals without written permission
- Deploying against real users without consent
- Using for stalking, surveillance, or harassment
- Any illegal activity in your jurisdiction

---

## ⚠️ Legal Disclaimer

> **CamSniper is provided for EDUCATIONAL and AUTHORIZED SECURITY TESTING purposes only.**
>
> The developers and contributors are **NOT** responsible for any misuse, damage, or illegal activities caused by this tool. By downloading and using CamSniper, you agree that:
>
> 1. You have **explicit written authorization** from all targets
> 2. You take **full legal responsibility** for how you use this tool
> 3. You will comply with all applicable **local, state, and federal laws**
> 4. You will **not use this tool** for any unauthorized or illegal purposes
>
> Unauthorized use of this tool may violate the **Computer Fraud and Abuse Act (CFAA)**, **IT Act 2000** (India), or equivalent laws in your country.

---

## ⚖️ License & Credits

**Copyright © 2026 [Prem Kumar (Kali-Prem)](https://github.com/Kali-Prem)**

This project is licensed under the **Apache License 2.0** — see the [LICENSE](LICENSE) file for the full terms.

### Forking & Attribution Rules
You are welcome to fork, study, or build upon this project under the terms of the Apache License 2.0, **provided that**:
1. **Credit the Original Author**: You must retain the original copyright notice and give clear credit to **Prem Kumar ([@Kali-Prem](https://github.com/Kali-Prem))** with a link back to [`Kali-Prem/CamSniper`](https://github.com/Kali-Prem/CamSniper).
2. **Include the License**: All copies, forks, and derivative works must include the [LICENSE](LICENSE) file.
3. **Document Changes**: Any modified files must carry prominent notices stating that you changed them — do not remove author attribution or claim the original work as your own.

---
