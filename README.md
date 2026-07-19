# 🛍️ CURATE AI - Next-Gen Intelligent E-Commerce Aggregator

<div align="center">
  <img src="https://img.shields.io/badge/Status-Hackathon_Ready-FF5722?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Privacy-Zero_Geospatial_Tracking-4CAF50?style=for-the-badge" alt="Privacy" />
  <img src="https://img.shields.io/badge/UI-3D_Rendering_Engine-8A2BE2?style=for-the-badge" alt="3D UI" />
  <img src="https://img.shields.io/badge/AI-Google_Gemini_Orchestration-blue?style=for-the-badge" alt="AI" />
</div>

<br/>

**Curate AI** is a highly advanced, AI-orchestrated e-commerce aggregation engine designed to eliminate digital market fragmentation. By leveraging natural language processing and real-time web scraping, it unifies product discovery, cross-vendor price comparison, and specification analysis into a single, immersive, and strictly privacy-compliant interface.

---

## 🚀 The Core Problem
Modern e-commerce is broken by "tab fatigue" and intrusive surveillance capitalism:
1. **Scattered Data:** Users must navigate multiple platforms (Amazon, Flipkart, Meesho) to compare prices and check stock authenticity.
2. **Intrusive Tracking:** Shopping apps notoriously exploit geospatial data, location APIs, and background coordinates to build invasive user profiles.
3. **Clunky Interfaces:** Traditional aggregators rely on basic 2D grids with poor accessibility standards.

## 💡 The Curate AI Innovation
Curate AI completely bypasses traditional search logic. Users interact with the engine using natural, conversational prompts (e.g., *"Is the Asus TUF Gaming A16 available with a discount?"*). The system instantly orchestrates a live data fetch, returning a rich comparison matrix. 

**Our definitive guarantee: Curate AI operates on a strict Zero-Tracking Architecture. What you search remains absolutely private.**

---

## ✨ Deep Technical Features

### 1. 🤖 AI-Driven Prompt Orchestration
*   **Intelligent Parsing:** Utilizes the Google Gemini AI framework to parse complex user intents, extracting product names, desired specifications, and budget constraints from raw text.
*   **Dynamic Response Schema:** Ensures strict JSON classification outputs, eliminating parsing syntax errors during real-time data handoffs.

### 2. 🛡️ Immutable Privacy Architecture (Zero-Geospatial Policy)
*   **No Location Tracking:** The entire repository is fundamentally scrubbed of geolocation APIs, coordinate parsing logic, and IP-tracking middleware. 
*   **Stateless Scraping:** Search queries are processed securely without tying request origins to user location profiles.

### 3. 🎨 Immersive 3D UI & Accessibility
*   **3D Rendering Properties:** Abandons standard 2D animation pipelines in favor of high-fidelity 3D spatial properties. Product images and hero sections utilize perspective depths, transform-styles, and glossy reflection overlays to create a premium visual experience.
*   **Strict Accessibility Compliance:** Every interactive element, search bar, and authentication component strictly employs the `aria-label="Text Input"` attribute, ensuring flawless screen-reader parsing and ADA compliance.

### 4. ⚡ Real-Time Data Aggregation
*   **Scraping Engine:** Powered by the ZenRows API to bypass complex bot-protection measures on major e-commerce platforms.
*   **Robust Tag Fallbacks:** Custom OpenGraph meta-tag extractors (`og:title`, `og:image`) guarantee pristine visual and textual data extraction even when primary DOM structures change.

---

## 🛠️ System Architecture & Tech Stack

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS | High-performance, 3D-rendered user interface. |
| **Backend** | Node.js, Express.js | API routing and request sanitization. |
| **Orchestration** | Google Generative AI | Natural Language Understanding & query structuring. |
| **Data Scraping** | ZenRows API | Live HTML parsing and data extraction. |
| **Database/Auth** | Firebase / Firestore | Secure client state management. |

---

## 📁 Project Structure

```text
📦 Curate-AI
 ┣ 📂 src
 ┃ ┣ 📂 components
 ┃ ┃ ┣ 📂 UI         # 3D interactive components
 ┃ ┃ ┗ 📜 Sidebar    # Navigation and session history
 ┃ ┣ 📂 services     # API bridges (ZenRows, Gemini)
 ┃ ┣ 📜 App.tsx      # Main application state
 ┃ ┗ 📜 main.tsx     # DOM rendering
 ┣ 📜 server.ts      # Express backend & error propagation
 ┣ 📜 firebase.js    # Firebase configuration
 ┣ 📜 .env.example   # Environment variables template
 ┗ 📜 package.json   # Dependencies
