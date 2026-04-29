# Task 2 — 3D Model Viewer (Three.js)

## 📌 Overview

This project implements a 3D model viewer using Three.js with a focus on optimized loading and performance.

---

## 🚀 Features

- Loads a custom `.glb` model (cube)
- Lazy loads Three.js using dynamic import
- Displays loader UI while model is loading
- Logs model load time in console
- Interactive controls (zoom, rotate, pan using OrbitControls)
- Basic lighting setup for better visualization

---

## 🧠 Key Concepts Used

- Three.js (Scene, Camera, Renderer)
- GLTFLoader for loading GLB models
- DRACO compression (supported)
- Lazy loading (performance optimization)
- requestAnimationFrame (render loop)
- Memory cleanup using `dispose()`

---

## ▶️ How to Run

```bash
npm install
npm run dev
```
