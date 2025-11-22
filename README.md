# 🌟 Lumi - Serendipitous Study Group Formation System

<div align="center">
  
![Lumi Logo](https://img.shields.io/badge/Lumi-Phygital_Collaboration-6366f1?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-10b981?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-8b5cf6?style=for-the-badge)

**Luminescence in Learning: A Phygital Approach to Serendipitous Collaboration**

*Transform study spaces into collaborative networks through ambient signaling and calm technology*

[View Demo](#) · [Report Bug](#) · [Request Feature](#)

</div>

---

## 📖 About The Project

**Lumi** is a revolutionary phygital (physical + digital) intervention designed to facilitate the formation of reading and studying groups within the IIT Gandhinagar campus. Based on comprehensive UX research and grounded in established theories from HCI, Social Psychology, and Computer-Supported Collaborative Learning (CSCL), Lumi addresses the paradox of connected isolation in modern study environments.

### The Problem

Students at IITGN are hyper-connected via digital platforms (WhatsApp, Discord) but experience:
- **Social Deadlock**: 72% fear interrupting others in quiet study spaces
- **Digital Noise**: 80% distraction rate in group chats
- **Maggu Culture**: 65% study alone unnecessarily due to academic pressure stigma

### The Solution

Lumi introduces a dual-component ecosystem:

1. **Lumi Beacon** (Physical)
   - Portable ambient light device (ESP32-based)
   - Tangible interaction (rotate, tap, flip)
   - Universal color-coded signaling
   - Mesh networking for robustness

2. **Lumi App** (Digital)
   - Campus Pulse Map (privacy-first heatmap)
   - Proximity matching via BLE
   - Subject-based discovery
   - Real-time activity visualization

---

## ✨ Key Features

### 🎯 Core Functionality

- **Ambient Status Signaling**: Non-intrusive visual cues indicating study availability
- **Proximity Matching**: Automatic discovery of compatible study partners within 10m
- **Campus Pulse Map**: Privacy-preserving heatmap of study activity across campus
- **Universal Color Code**:
  - 🟢 Green: Open Study
  - 🔴 Red: Deep Work (Do Not Disturb)
  - 🔵 Blue: Looking for Group
  - 🟡 Yellow: Taking Break
  - ⚪ Cyan: Match Found!

### 🔬 Research Foundation

Built on rigorous theoretical frameworks:
- **Social Interdependence Theory** (Johnson & Johnson)
- **Calm Technology** (Weiser & Brown)
- **Social Translucence** (Erickson & Kellogg)
- **Proxemic Interaction** (Hall)
- **Tangible User Interfaces** (Ishii & Ullmer)

### 📊 Validation Results

Based on Wizard of Oz prototype testing:
- **82/100** System Usability Scale (Grade A - Excellent)
- **90%** Social Comfort Improvement
- **4.8/5** Ease of Use Rating
- **4.5/5** Likelihood to Adopt

---

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- ESP32 microcontroller (for physical beacon - optional for web demo)
- Node.js 14+ (optional, for local development server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lumi.git
   cd lumi
   ```

2. **Open the project**
   
   Simply open `index.html` in your browser to view the landing page.
   
   Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

3. **Navigate to Dashboard**
   
   Click "Launch App" or directly open `dashboard.html`

### File Structure

```
lumi/
├── index.html              # Landing page
├── dashboard.html          # Main application dashboard
├── beacon-setup.html       # Beacon configuration page (optional)
├── css/
│   ├── styles.css         # Main stylesheet
│   ├── dashboard.css      # Dashboard-specific styles
│   └── animations.css     # Animation definitions
├── js/
│   ├── main.js           # Landing page functionality
│   └── dashboard.js      # Dashboard app logic
├── assets/               # Images, icons, sounds (if any)
└── README.md            # This file
```

---

## 💻 Usage

### For Students

1. **Access the Dashboard**
   - Navigate to `dashboard.html`
   - View the welcome screen

2. **Set Your Status**
   - Select your current subject from the dropdown
   - Choose your status mode (Open Study, Looking for Group, Deep Work, Taking Break)
   - Click "Activate Beacon"

3. **Discover Study Partners**
   - Check the Campus Pulse map to see where students are studying your subject
   - When nearby compatible students are detected, your beacon will pulse cyan
   - Join existing study groups or wait for others to find you

4. **Track Your Activity**
   - View study streaks and karma points
   - Check collaboration statistics
   - See recent activity history

### For Administrators

1. **Deploy Beacons**
   - 3D print beacon casings using provided STL files (Tinkerers' Lab)
   - Program ESP32 modules with mesh networking firmware
   - Distribute to students

2. **Monitor Analytics**
   - Track campus-wide study activity
   - Identify popular study zones
   - Gather data for resource allocation

---

## 🎨 Design System

### Color Palette

```css
Primary:     #6366f1  /* Indigo */
Secondary:   #8b5cf6  /* Purple */
Accent:      #ec4899  /* Pink */

Beacon Colors:
Green:       #10b981  /* Open Study */
Red:         #ef4444  /* Deep Work */
Blue:        #3b82f6  /* Looking for Group */
Yellow:      #f59e0b  /* Taking Break */
Cyan:        #06b6d4  /* Match Found */

Neutrals:
Dark BG:     #0f0f1a
Dark Card:   #1a1a2e
Text:        #ffffff
```

### Typography

- **Display**: Poppins (Headings)
- **Body**: Inter (Content)

### Components

All UI components follow Material Design 3.0 principles with custom adaptations for dark mode and accessibility.

---

## 🛠️ Technical Architecture

### Frontend Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox
- **JavaScript (Vanilla)**: No framework dependencies
- **Font Awesome 6**: Icons
- **Google Fonts**: Typography

### Backend (Future Implementation)

- **Node.js + Express**: API server
- **MongoDB**: User data and activity logs
- **Socket.io**: Real-time proximity updates
- **ESP-MESH**: Beacon mesh networking

### Hardware Specifications

- **Microcontroller**: ESP32 (WiFi + BLE)
- **Display**: RGB LED Ring (WS2812B)
- **Input**: Rotary encoder + capacitive touch
- **Sensors**: Accelerometer (auto-sleep)
- **Power**: 1000mAh LiPo battery
- **Casing**: 3D printed (PLA/PETG)

---

## 📱 Responsive Design

Lumi is fully responsive and optimized for:
- 📱 Mobile: 320px - 768px
- 💻 Tablet: 768px - 1024px
- 🖥️ Desktop: 1024px+

All interactions are touch and mouse friendly.

---

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**
- Semantic HTML structure
- Keyboard navigation support
- ARIA labels for screen readers
- High contrast color ratios
- Focus indicators
- Reduced motion support

---

## 🔐 Privacy & Security

### Privacy-First Design

- **No GPS Tracking**: Location data is zone-level (e.g., "Library Block A")
- **Opt-in Sharing**: All status sharing is explicit and user-controlled
- **Proximity Only**: Specific matches only happen within 10m via BLE
- **Anonymous Heatmaps**: Campus Pulse shows aggregate data, not individuals
- **Local Processing**: Bluetooth proximity detected on-device

### Data Collection

Minimal data collected:
- Current study subject (temporary, session-based)
- Zone-level presence (not precise location)
- Usage statistics (anonymized)

---

## 🧪 Testing

### Wizard of Oz Prototype

Conducted with 10 participants at IITGN Library:
- Mock beacons with remote-controlled LEDs
- Paper prototype of app interface
- Real-world library environment
- Mixed demographics (1st year to PhD)

### Key Findings

1. **Permission Effect**: Green light explicitly grants permission to interrupt
2. **Cyan Magic**: Synchronized pulsing creates instant icebreaker
3. **Red Shield**: "Do Not Disturb" mode increases deep work safety
4. **Auto-Awareness**: Forgot to update? Accelerometer auto-switches to "Away"

---

## 🗺️ Roadmap

### Phase 1: Web App (Current)
- [x] Landing page design
- [x] Dashboard interface
- [x] Campus Pulse visualization
- [x] Beacon control simulation
- [ ] User authentication
- [ ] Database integration

### Phase 2: Hardware Prototype
- [ ] ESP32 firmware development
- [ ] LED ring control
- [ ] BLE proximity detection
- [ ] Battery management
- [ ] 3D printed enclosure

### Phase 3: Pilot Deployment
- [ ] 50 beacons at Central Library
- [ ] Student onboarding
- [ ] Data collection & analysis
- [ ] Iterative improvements

### Phase 4: Campus-Wide Rollout
- [ ] 200+ beacons across all zones
- [ ] Integration with library systems
- [ ] Gamification features
- [ ] Mobile app (iOS/Android)

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Areas for Contribution

- UI/UX improvements
- Accessibility enhancements
- ESP32 firmware development
- Backend API implementation
- Documentation improvements
- Translation (Hindi, Gujarati)

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👥 Team

**IIT Gandhinagar - Foundations of User Experience Course (Semester 1, 2025-2026)**

Research & Design Team:
- UX Research Lead
- Interaction Designer
- Frontend Developer
- Hardware Engineer
- Visual Designer

Faculty Advisor: [Faculty Name]

---

## 🙏 Acknowledgments

- IIT Gandhinagar Library Staff
- Student participants in user research
- Tinkerers' Lab for prototyping support
- Campus IT for infrastructure support
- All references cited in the research document (102 sources)

---

## 📞 Contact

Project Link: [https://github.com/yourusername/lumi](https://github.com/yourusername/lumi)

Email: [your.email@iitgn.ac.in](mailto:your.email@iitgn.ac.in)

---

## 📚 Research Paper

For detailed methodology, theoretical framework, and evaluation results, please refer to:

**"Luminescence in Learning: A Phygital Approach to Serendipitous Collaboration and Study Group Formation at IIT Gandhinagar"**

*Full research report available in `Study Group Project Design Brief.pdf`*

---

<div align="center">

### ⭐ Star this repo if Lumi helped you!

**Made with 💜 at IIT Gandhinagar**

![IIT Gandhinagar](https://img.shields.io/badge/IIT-Gandhinagar-orange?style=for-the-badge)

</div>
