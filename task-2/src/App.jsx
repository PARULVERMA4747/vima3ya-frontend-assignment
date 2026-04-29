import { useEffect, useRef, useState } from "react";

function App() {
  const mountRef = useRef(null);
  const hasRun = useRef(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    let renderer, scene, controls;

    const init = async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import(
        "three/examples/jsm/loaders/GLTFLoader"
      );
      const { DRACOLoader } = await import(
        "three/examples/jsm/loaders/DRACOLoader"
      );
      const { OrbitControls } = await import(
        "three/examples/jsm/controls/OrbitControls"
      );

      console.log("🚀 App started");

      const start = performance.now();

      // Scene
      scene = new THREE.Scene();
      scene.background = new THREE.Color("#111");

      // Camera
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 6;

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      mountRef.current.appendChild(renderer.domElement);

      // Lights
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
      scene.add(hemiLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1);
      dirLight.position.set(5, 5, 5);
      scene.add(dirLight);

      // 🔥 Orbit Controls (zoom + drag)
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;

      // 🔥 DRACO Setup (MANDATORY)
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath(
        "https://www.gstatic.com/draco/versioned/decoders/1.5.6/"
      );

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      console.log("📦 Loading model...");

      // 🔥 Load YOUR compressed model
      loader.load(
        "/model.glb",
        (gltf) => {
          console.log("✅ MODEL LOADED SUCCESS");

          const model = gltf.scene;

          // Adjust size
          model.scale.set(0.5, 0.5, 0.5);

          scene.add(model);

          console.log(
            `⏱ Model loaded in ${(performance.now() - start).toFixed(2)} ms`
          );

          setLoading(false);
        },
        undefined,
        (error) => {
          console.error("❌ ERROR LOADING MODEL:", error);
        }
      );

      // Animation loop
      const animate = () => {
        requestAnimationFrame(animate);

        if (scene) {
          scene.rotation.y += 0.01;
        }

        controls.update();
        renderer.render(scene, camera);
      };

      animate();
    };

    init();

    // Cleanup
    return () => {
      if (scene) {
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        });
      }
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <>
      {/* 🔥 Loader UI */}
      {loading && (
        <div
          style={{
            position: "fixed",
            width: "100%",
            height: "100%",
            background: "#111",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "22px",
          }}
        >
          <div className="spinner"></div>
          Loading Model...
        </div>
      )}

      {/* Header */}
      <div
        style={{
          position: "fixed",
          top: 10,
          left: 20,
          color: "#fff",
          zIndex: 10,
        }}
      >
        3D Model Viewer 🚀
      </div>

      <div ref={mountRef}></div>
    </>
  );
}

export default App;
