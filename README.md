# PassManager - Local Password Manager

A premium, modern, and fully responsive password manager application built with React and Vite. PassManager allows you to store, view, and organize your online credentials safely in your browser.

---

## ✨ Features

- **Modern Glassmorphic UI**: Beautiful background glow, glassmorphic cards, and clean typography utilizing the **Outfit** Google Font.
- **Local Storage Integration**: All passwords are saved locally in the browser's `localStorage` (your data never leaves your device).
- **Masked Credentials**: Passwords in the credentials list table are masked by default to prevent shoulder surfing, with individual row toggles to reveal them.
- **Copy to Clipboard**: Quick copy buttons for URLs, usernames, and passwords with interactive toast confirmation alerts.
- **Full Responsiveness**: Adapts smoothly to mobile devices, tablets, and desktops with a clean, scrollable responsive table layout.
- **Micro-Animations**: Uses `<lord-icon>` animated icons for seamless interactions.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Bundler & Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (designed from scratch with backdrop-filter, flexbox, and grid systems)
- **Toast Notifications**: [React-Toastify](https://github.com/fkhadra/react-toastify)
- **ID Generation**: [UUID v4](https://github.com/uuidjs/uuid)

---

## 🚀 Getting Started

### 1. Install Dependencies
Run the following command to install required node modules:
```bash
npm install
```

### 2. Run the Development Server
Launch the application locally:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) (or the port specified in the terminal) in your browser.
