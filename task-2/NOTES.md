# NOTES — Task 2 (3D Model Viewer)

---

## 🧩 Model Creation

A custom 3D model was created to meet assignment requirements.
The model consists of basic geometric shapes (cube + cylinder), assembled into a simple scene.

---

## 📦 GLB Format

The model is exported in `.glb` format (binary version of glTF).

Advantages:

- Compact size
- Faster loading
- Includes geometry, materials, and textures in one file

---

## 🗜️ DRACO Compression

DRACO is a compression technique used for 3D meshes.

Benefits:

- Reduces file size significantly
- Improves network transfer speed

In this project:

- DRACO loader is configured in the application
- For a small model, the size difference is minimal, but it is important for large models

---

## ⚡ Lazy Loading

Three.js is a large library (~1MB+), so it is loaded dynamically using:

```js
const THREE = await import("three");
```
