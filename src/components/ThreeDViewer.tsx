import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, ZoomIn, ZoomOut, Move, Eye, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as THREE from "three";
import { HousingRecommendation } from "@/lib/recommendations";

interface Props {
  result: HousingRecommendation;
  familySize: number;
  isElevated: boolean;
  isCompact: boolean;
}

function buildModernHouse(scene: THREE.Scene) {
  // ── Materials (exact match from reference) ──
  const mats = {
    wall:   new THREE.MeshStandardMaterial({ color: 0xf0ede8, roughness: 0.8, metalness: 0.0 }),
    roof:   new THREE.MeshStandardMaterial({ color: 0x3a4a5e, roughness: 0.6, metalness: 0.1 }),
    glass:  new THREE.MeshStandardMaterial({ color: 0x4a7fa8, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.6 }),
    wood:   new THREE.MeshStandardMaterial({ color: 0xc88b3a, roughness: 0.7, metalness: 0.0 }),
    dark:   new THREE.MeshStandardMaterial({ color: 0x1a2030, roughness: 0.5, metalness: 0.2 }),
    ground: new THREE.MeshStandardMaterial({ color: 0x1e2a1e, roughness: 0.9, metalness: 0.0 }),
    path:   new THREE.MeshStandardMaterial({ color: 0xb0a898, roughness: 0.95, metalness: 0.0 }),
    trim:   new THREE.MeshStandardMaterial({ color: 0xe8e4de, roughness: 0.4, metalness: 0.1 }),
    accent: new THREE.MeshStandardMaterial({ color: 0xd4a84b, roughness: 0.4, metalness: 0.5 }),
    garage: new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.3, metalness: 0.6 }),
    shrub:  new THREE.MeshStandardMaterial({ color: 0x2d5a27, roughness: 1.0, metalness: 0.0 }),
  };

  function box(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }

  function shrub(x: number, y: number, z: number, s = 1) {
    const sg = new THREE.SphereGeometry(0.5 * s, 8, 8);
    const sm = new THREE.Mesh(sg, mats.shrub);
    sm.position.set(x, y, z);
    sm.castShadow = true;
    scene.add(sm);
    const tg = new THREE.CylinderGeometry(0.07 * s, 0.09 * s, 0.5 * s, 6);
    const tm = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0x5a3a1a, roughness: 0.9 }));
    tm.position.set(x, y - 0.5 * s, z);
    scene.add(tm);
  }

  // ── Ground Plane ──
  const groundGeo = new THREE.PlaneGeometry(50, 50);
  const ground = new THREE.Mesh(groundGeo, mats.ground);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Driveway/base slab
  box(14, 0.15, 12, mats.path, 0, 0.07, 0);

  // Path tiles
  for (let i = -1; i <= 1; i++) {
    box(0.9, 0.1, 0.9, mats.path, i * 1.1 + 0.3, 0.15, 4.5);
    box(0.9, 0.1, 0.9, mats.path, i * 1.1 + 0.3, 0.15, 5.5);
    box(0.9, 0.1, 0.9, mats.path, i * 1.1 + 0.3, 0.15, 6.2);
  }

  // ── Main House Body ──
  box(10, 3.2, 8, mats.wall, 0, 1.75, 0);
  box(9.5, 3.0, 7.5, mats.wall, 0.2, 4.9, 0.3);
  box(10.5, 0.35, 8.5, mats.roof, 0, 6.57, 0.2);
  box(1.2, 0.3, 8.5, mats.roof, -5.3, 6.57, 0.2);
  box(10.2, 0.2, 8.2, mats.trim, 0, 3.3, 0);

  // ── Right Annex / Entrance Feature ──
  box(4, 3.4, 5.5, mats.wall, 5.5, 1.8, -0.5);
  box(4.2, 0.3, 5.8, mats.roof, 5.5, 3.5, -0.5);
  box(3.8, 0.4, 0.25, mats.wood, 5.5, 3.55, -3.1);
  box(3.8, 0.4, 0.25, mats.wood, 5.5, 3.55, 2.1);
  for (let i = -1; i <= 1; i++) {
    box(0.08, 3.0, 0.8, mats.glass, 3.55, 1.8, i * 1.1 - 0.5);
  }
  box(4.0, 0.15, 5.6, mats.wood, 5.5, 3.38, -0.5);

  // ── Windows – Ground Floor Front ──
  box(3.5, 1.6, 0.12, mats.glass, -2, 1.9, 4.05);
  box(3.6, 1.7, 0.08, mats.dark, -2, 1.9, 4.08);
  box(3.7, 0.1, 0.15, mats.trim, -2, 2.75, 4.03);
  box(3.7, 0.1, 0.15, mats.trim, -2, 1.05, 4.03);
  box(1.2, 0.8, 0.12, mats.glass, 2.2, 1.5, 4.05);

  // ── Garage Door ──
  box(3.2, 2.1, 0.1, mats.garage, -2.8, 1.2, 4.06);
  for (let r = 0; r < 3; r++) {
    box(3.1, 0.06, 0.08, mats.dark, -2.8, 0.3 + r * 0.7, 4.09);
  }
  box(3.5, 2.4, 0.15, mats.dark, -2.8, 1.2, 3.98);

  // ── Second Floor Windows Front ──
  box(4.5, 1.2, 0.12, mats.glass, 0.5, 5.3, 4.05);
  box(4.6, 1.3, 0.08, mats.dark, 0.5, 5.3, 4.08);
  box(4.7, 0.1, 0.15, mats.trim, 0.5, 5.98, 4.03);
  box(4.7, 0.1, 0.15, mats.trim, 0.5, 4.62, 4.03);
  box(0.9, 1.0, 0.12, mats.glass, -3.5, 5.1, 4.05);

  // ── Side Windows ──
  box(0.12, 1.4, 2.5, mats.glass, -5.0, 1.8, 0);
  box(0.12, 1.0, 3.5, mats.glass, -5.0, 4.9, -0.5);
  box(0.12, 1.2, 1.8, mats.glass, 5.0, 4.9, 1.0);

  // ── Entrance Canopy ──
  box(2.5, 0.2, 2.0, mats.roof, 1.5, 3.1, 3.5);
  box(0.12, 0.8, 0.12, mats.trim, 0.5, 2.7, 3.5);
  box(0.12, 0.8, 0.12, mats.trim, 2.5, 2.7, 3.5);
  box(2.3, 0.06, 1.8, mats.wood, 1.5, 3.0, 3.5);

  // ── Entrance Door ──
  box(1.1, 2.3, 0.1, mats.dark, 1.5, 1.35, 4.05);
  box(0.6, 2.2, 0.12, mats.glass, 1.5, 1.35, 4.04);
  box(1.2, 2.4, 0.14, mats.trim, 1.5, 1.35, 3.98);

  // ── Retaining Walls / Planters ──
  box(1.0, 0.7, 8.0, mats.wall, -6.0, 0.5, 0);
  box(8.0, 0.7, 0.9, mats.wall, -1.0, 0.5, -4.45);
  box(3.0, 0.6, 0.9, mats.wall, 6.0, 0.5, 4.5);
  box(0.7, 0.5, 1.5, mats.ground, -6.0, 1.0, -2.0);

  // ── Shrubs / Trees ──
  shrub(-6.0, 1.55, -2.0, 1.1);
  shrub(-6.0, 1.4, -2.8, 0.7);
  shrub(6.5, 1.1, 4.8, 0.8);
  shrub(5.0, 0.9, -3.8, 0.75);
  box(1.2, 0.5, 0.4, mats.shrub, 3.2, 0.65, 3.5);

  // ── Decorative Accents ──
  box(0.25, 3.0, 0.2, mats.accent, -1.1, 1.6, 4.1);
  box(0.15, 1.0, 0.15, mats.dark, 2.2, 0.65, 6.5);
  box(0.35, 0.3, 0.25, mats.accent, 2.2, 1.25, 6.5);

  // ── Grid Floor Detail ──
  const gridHelper = new THREE.GridHelper(50, 50, 0x1a2535, 0x1a2535);
  gridHelper.position.y = 0.01;
  scene.add(gridHelper);
}

export default function ThreeDViewer({ result }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [wireframe, setWireframe] = useState(false);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraAngle = useRef({ theta: 0.6, phi: 0.55, radius: 22 });
  const target = useRef(new THREE.Vector3(0, 2, 0));
  const isDragging = useRef(false);
  const isRightDrag = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const ambLightRef = useRef<THREE.AmbientLight | null>(null);
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d1525);
    scene.fog = new THREE.Fog(0x0d1525, 30, 80);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 200);
    camera.position.set(14, 10, 16);
    camera.lookAt(0, 2, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ── Lights (exact match) ──
    const ambLight = new THREE.AmbientLight(0x8ab0d8, 0.4);
    scene.add(ambLight);
    ambLightRef.current = ambLight;

    const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.2);
    sunLight.position.set(15, 20, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    scene.add(sunLight);
    sunLightRef.current = sunLight;

    const fillLight = new THREE.DirectionalLight(0x4488cc, 0.3);
    fillLight.position.set(-10, 5, -5);
    scene.add(fillLight);

    // Build the house
    buildModernHouse(scene);

    // Camera controls
    const updateCamera = () => {
      const { theta, phi, radius } = cameraAngle.current;
      const t = target.current;
      camera.position.x = t.x + radius * Math.sin(phi) * Math.sin(theta);
      camera.position.y = t.y + radius * Math.cos(phi);
      camera.position.z = t.z + radius * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(t);
    };
    updateCamera();

    // Mouse
    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      isRightDrag.current = e.button === 2;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isDragging.current = false; };
    const onContextMenu = (e: Event) => e.preventDefault();
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;

      if (isRightDrag.current) {
        const right = new THREE.Vector3().crossVectors(
          new THREE.Vector3(0, 1, 0),
          new THREE.Vector3().subVectors(camera.position, target.current).normalize()
        );
        target.current.addScaledVector(right, dx * 0.02);
        target.current.y -= dy * 0.02;
      } else {
        cameraAngle.current.theta -= dx * 0.007;
        cameraAngle.current.phi = Math.max(0.15, Math.min(Math.PI * 0.48, cameraAngle.current.phi - dy * 0.007));
      }
      lastMouse.current = { x: e.clientX, y: e.clientY };
      updateCamera();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraAngle.current.radius = Math.max(5, Math.min(60, cameraAngle.current.radius + e.deltaY * 0.04));
      updateCamera();
    };

    // Touch
    let lastTouchDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        lastMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      if (e.touches.length === 2) {
        lastTouchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDragging.current) {
        const dx = e.touches[0].clientX - lastMouse.current.x;
        const dy = e.touches[0].clientY - lastMouse.current.y;
        cameraAngle.current.theta -= dx * 0.007;
        cameraAngle.current.phi = Math.max(0.15, Math.min(1.5, cameraAngle.current.phi - dy * 0.007));
        lastMouse.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        updateCamera();
      }
      if (e.touches.length === 2) {
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        cameraAngle.current.radius = Math.max(5, Math.min(60, cameraAngle.current.radius - (d - lastTouchDist) * 0.05));
        lastTouchDist = d;
        updateCamera();
      }
    };
    const onTouchEnd = () => { isDragging.current = false; };

    renderer.domElement.addEventListener("mousedown", onMouseDown);
    renderer.domElement.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    renderer.domElement.addEventListener("touchstart", onTouchStart, { passive: true });
    renderer.domElement.addEventListener("touchmove", onTouchMove, { passive: true });
    renderer.domElement.addEventListener("touchend", onTouchEnd);

    // Animate
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
      renderer.domElement.removeEventListener("mousedown", onMouseDown);
      renderer.domElement.removeEventListener("contextmenu", onContextMenu);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.domElement.removeEventListener("touchstart", onTouchStart);
      renderer.domElement.removeEventListener("touchmove", onTouchMove);
      renderer.domElement.removeEventListener("touchend", onTouchEnd);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const resetCamera = () => {
    cameraAngle.current = { theta: 0.6, phi: 0.55, radius: 22 };
    target.current.set(0, 2, 0);
  };

  const zoom = (dir: number) => {
    cameraAngle.current.radius = Math.max(5, Math.min(60, cameraAngle.current.radius + dir * 3));
  };

  const toggleWireframe = () => {
    const newWire = !wireframe;
    setWireframe(newWire);
    sceneRef.current?.traverse((o: any) => {
      if (o.isMesh && o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m: any) => (m.wireframe = newWire));
        else o.material.wireframe = newWire;
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="relative rounded-2xl border border-border/30 overflow-hidden shadow-elevated" style={{ background: "#0d1525" }}>
        <div ref={containerRef} className="w-full aspect-[16/9]" />

        {/* UI Panel - top left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute top-4 left-4 z-10"
        >
          <div className="backdrop-blur-xl rounded-xl px-5 py-4 space-y-2" style={{ background: "rgba(10,15,26,0.85)", border: "1px solid rgba(100,160,255,0.3)" }}>
            <h2 className="text-[12px] font-bold tracking-[2px] uppercase" style={{ color: "#7eb8ff" }}>Modern House</h2>
            <p className="text-[10px]" style={{ color: "#6a7fa8" }}>3D Architectural Model</p>
            <div className="h-px my-2" style={{ background: "rgba(100,160,255,0.15)" }} />
            <div className="flex flex-col gap-1.5">
              {[
                { label: "⬡ Wireframe", action: toggleWireframe },
                { label: "⟳ Reset View", action: resetCamera },
              ].map(btn => (
                <button key={btn.label} onClick={btn.action}
                  className="w-full px-3 py-2 rounded-lg text-[11px] font-semibold text-center transition-all"
                  style={{
                    border: "1px solid rgba(126,184,255,0.3)",
                    background: "rgba(126,184,255,0.08)",
                    color: "#aacfff",
                    letterSpacing: "0.5px",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,184,255,0.2)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(126,184,255,0.08)"; e.currentTarget.style.color = "#aacfff"; }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Zoom buttons - top right */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <Button size="icon" variant="outline"
            className="h-9 w-9 rounded-lg border-[rgba(100,160,255,0.3)] hover:border-[rgba(100,160,255,0.6)]"
            style={{ background: "rgba(10,15,26,0.7)", color: "#aacfff" }}
            onClick={() => zoom(-1)}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline"
            className="h-9 w-9 rounded-lg border-[rgba(100,160,255,0.3)] hover:border-[rgba(100,160,255,0.6)]"
            style={{ background: "rgba(10,15,26,0.7)", color: "#aacfff" }}
            onClick={() => zoom(1)}>
            <ZoomOut className="w-4 h-4" />
          </Button>
        </div>

        {/* Bottom hint bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="rounded-full px-5 py-2 text-[11px] tracking-wider"
            style={{
              background: "rgba(10,15,26,0.75)",
              border: "1px solid rgba(100,160,255,0.2)",
              backdropFilter: "blur(8px)",
              color: "#6a7fa8",
            }}>
            🖱 Drag to orbit · Scroll to zoom · Right-drag to pan
          </div>
        </motion.div>
      </div>
    </div>
  );
}
