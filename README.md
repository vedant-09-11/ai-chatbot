# Arya AI - Aryabhata Interactive Chatbot

Arya AI is a clean, modern, full-page AI chatbot designed as an educational assistant specializing in the historic life, astronomical models, mathematical breakthroughs, and scientific achievements of the ancient Indian polymath **Aryabhata** (476–550 CE).

This chatbot features a premium minimalist design inspired by ChatGPT, Claude, and Meta AI, in an elegant black and gold Ancient Imperial Indian aesthetic.

---

## 📂 Folder Structure

The structural layout of this chatbot is exceptionally clean, robust, and completely self-contained:

```text
standalone/
├── index.html         # Full-page client-side web markup (Vedic Emblem, Starter Grid)
├── style.css          # Modern dark & slate layout stylings (Black & Gold theme)
├── script.js          # Dynamic chat logic (Session History scrollers, typing skeletons)
├── server.js          # Secure Express proxy backend (Gemini API integrations)
├── package.json       # Startup scripts and npm dependencies
└── .env.example       # Guided Environment secrets template file
```

---

## 🛠️ Installation Instructions

To run this application locally on your computer, complete the following quick-start sequence:

### Prerequisite
* Make sure you have **Node.js** (v18 or higher) installed on your computer.

### Step-by-Step Launch
1. **Navigate to Directory**:
   ```bash
   cd standalone
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Secrets**:
   * Copy the template environment file:
     ```bash
     cp .env.example .env
     ```
   * Open the new `.env` file in a text editor and paste your **GEMINI_API_KEY** retrieved from [Google AI Studio](https://aistudio.google.com).

4. **Boot Server**:
   ```bash
   npm start
   ```
5. **Open Sandbox**:
   * Go to `http://localhost:3000` in your web browser to start interacting with Arya AI.

---

## 🐳 Deployment Instructions

You can host and scale this application easily on any web container service:

### A. Deploy to Render (Node.js Service)
1. Commit the `standalone` folder to a public or private **GitHub** repository.
2. Sign in to your **Render Dashboard** (https://render.com) and click **New > Web Service**.
3. Connect your GitHub repository.
4. Set the following Build and Boot properties:
   * **Root Directory**: `standalone` (or blanket from roots)
   * **Runtime**: `Node`
   * **Build Command**: `npm install`
   * **Start Command**: `npm start`
5. Go to the **Environment** tab and add your secret variable:
   * `GEMINI_API_KEY` = *[Your actual key]*
6. Click **Deploy Web Service**.

### B. Deploy to Railway or Heroku
1. Initialize a git repository inside the directory:
   ```bash
   git init
   git add .
   git commit -m "deploy: initial commit arya_ai"
   ```
2. Create a new service on Heroku or Railway, selecting "Deploy from GitHub".
3. Add the variable `GEMINI_API_KEY` to the service's Config Vars / variables panel.
4. Railway/Heroku will automatically discover the `package.json` and run the script with `npm start` binding to the required `$PORT` parameter.

### C. Host on Vercel (Static Client + Serverless Proxies)
To deploy as standard serverless endpoints on Vercel:
1. Ensure your Express paths or api endpoints route correctly, or rename `server.js` matching standard standard api routing structures (`api/chat.js`).
2. Alternatively, Vercel supports standard express routing layers via `vercel.json` configurations.

---

## 🏛️ Arya AI - Knowledge Capabilities

Arya AI specializes exclusively in the classical period of Indian astromathematics:
* **The Aryabhatiya (CE 499)**: Gitikapada, Ganitapada, Kalakriyapada, Golapada (121 verses total).
* **Pi (π) Approximation**: Computed to four decimal places as `3.1416`, noting that the value is an approximation (*āsanna*).
* **Earth Axis Rotation**: Theorized that the Earth spins on its own axis to generate day/night, explained via a boat sailing downstream.
* **Celestial Mechanics**: Proved that solar and lunar eclipses are caused by Earth/Moon shadows rather than mythological demons.
* **Vedic Mathematics**: Refined positional place-value notation utilizing zero, and formed early sine tables (*Ardhajya*).
