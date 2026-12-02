import { useRef, useEffect } from "react";
import * as THREE from "three";

/**
 * Calm architectural obsidian + brushed-metal + vermilion (#E0461D) wireframe sculpture.
 * Zero neon bloom, subtle mouse parallax, respects prefers-reduced-motion.
 */
export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#09090B");
    scene.fog = new THREE.Fog("#09090B", 26, 68);

    // Orthographic isometric-ish architectural camera
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -120, 180);
    const baseCamPos = new THREE.Vector3(24, 20, 24);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 1.5, 0);

    function updateCamera() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / Math.max(h, 1);
      const frustum = w < 768 ? 20 : 15.5;
      camera.left = -frustum * aspect;
      camera.right = frustum * aspect;
      camera.top = frustum;
      camera.bottom = -frustum;
      camera.updateProjectionMatrix();
    }

    // Restrained architectural lighting (no neon point lights)
    const ambient = new THREE.AmbientLight("#d4d4d8", 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#f4f4f5", 1.35);
    keyLight.position.set(18, 32, 14);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#a1a1aa", 0.55);
    rimLight.position.set(-22, 14, -18);
    scene.add(rimLight);

    const vermilionAccentLight = new THREE.PointLight("#E0461D", 1.25, 36, 1.8);
    vermilionAccentLight.position.set(5, 7, 4);
    scene.add(vermilionAccentLight);

    // Root sculpture group shifted slightly right on desktop so left typography breathes
    const root = new THREE.Group();
    const applyRootOffset = () => {
      root.position.set(window.innerWidth >= 1024 ? 5.2 : 0.6, -1.2, 0);
    };
    applyRootOffset();
    scene.add(root);

    // 1. Subtle architectural datum floor grid
    const gridHelper = new THREE.GridHelper(44, 22, 0x27272a, 0x18181c);
    gridHelper.position.y = -0.02;
    root.add(gridHelper);

    // 2. Architectural obsidian + brushed-metal plinth matrix
    const GRID = 7;
    const SPACING = 2.35;
    const BOX_W = 1.85;

    const unitBox = new THREE.BoxGeometry(BOX_W, 1, BOX_W);
    const unitEdges = new THREE.EdgesGeometry(unitBox);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: "#121215",
      metalness: 0.55,
      roughness: 0.42,
    });
    const brushedMat = new THREE.MeshStandardMaterial({
      color: "#1b1b20",
      metalness: 0.78,
      roughness: 0.28,
    });

    const hairlineEdgeMat = new THREE.LineBasicMaterial({
      color: "#3f3f46",
      transparent: true,
      opacity: 0.48,
    });
    const vermilionEdgeMat = new THREE.LineBasicMaterial({
      color: "#E0461D",
      transparent: true,
      opacity: 0.92,
    });

    interface ColumnItem {
      group: THREE.Group;
      baseH: number;
      currentH: number;
      phase: number;
      gx: number;
      gz: number;
      isFocal: boolean;
    }

    const columns: ColumnItem[] = [];
    const half = (GRID - 1) / 2;

    for (let x = 0; x < GRID; x++) {
      for (let z = 0; z < GRID; z++) {
        const dx = x - half;
        const dz = z - half;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist > 3.65) continue;

        const isFocal = (x === 3 && z === 3) || (x === 4 && z === 2) || (x === 2 && z === 4);
        const isBrushed = (x + z) % 2 === 0;
        const baseH = isFocal
          ? 4.6 - dist * 0.45
          : Math.max(0.45, 3.1 - dist * 0.62 + (((x * 7 + z * 13) % 5) * 0.24));

        const colGroup = new THREE.Group();
        colGroup.position.set(dx * SPACING, baseH * 0.5, dz * SPACING);
        colGroup.scale.y = baseH;

        const mesh = new THREE.Mesh(unitBox, isBrushed ? brushedMat : obsidianMat);
        colGroup.add(mesh);

        const edges = new THREE.LineSegments(
          unitEdges,
          isFocal ? vermilionEdgeMat : hairlineEdgeMat,
        );
        colGroup.add(edges);

        root.add(colGroup);
        columns.push({
          group: colGroup,
          baseH,
          currentH: baseH,
          phase: x * 0.55 + z * 0.72,
          gx: dx,
          gz: dz,
          isFocal,
        });
      }
    }

    // 3. Floating precision vermilion wireframe datum frame above center monolith
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(5.6, 5.6, 5.6));
    const frameMat = new THREE.LineBasicMaterial({
      color: "#E0461D",
      transparent: true,
      opacity: 0.55,
    });
    const datumFrame = new THREE.LineSegments(frameGeo, frameMat);
    datumFrame.position.set(0, 4.6, 0);
    datumFrame.rotation.set(0, Math.PI / 4, 0);
    root.add(datumFrame);

    // Subtle secondary brushed-metal wireframe ring
    const outerFrameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(8.8, 0.08, 8.8));
    const outerFrameMat = new THREE.LineBasicMaterial({
      color: "#52525b",
      transparent: true,
      opacity: 0.4,
    });
    const outerDatum = new THREE.LineSegments(outerFrameGeo, outerFrameMat);
    outerDatum.position.set(0, 2.2, 0);
    root.add(outerDatum);

    // Subtle mouse parallax
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      targetPointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetPointer.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateCamera();
      applyRootOffset();
      if (prefersReducedMotion) renderer.render(scene, camera);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    updateCamera();

    let rafId = 0;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      // Calm camera parallax
      camera.position.x = baseCamPos.x + currentPointer.x * 2.1;
      camera.position.y = baseCamPos.y - currentPointer.y * 1.4;
      camera.position.z = baseCamPos.z - currentPointer.x * 1.2;
      camera.lookAt(0, 1.5, 0);

      // Slow architectural breathing on monoliths
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const wave = Math.sin(elapsed * 0.55 + col.phase) * (col.isFocal ? 0.24 : 0.14);
        const cursorInfluence =
          Math.max(
            0,
            1 -
              Math.hypot(col.gx - currentPointer.x * 2.5, col.gz - currentPointer.y * 2.5) * 0.35,
          ) * 0.55;
        const targetH = Math.max(0.35, col.baseH + wave + cursorInfluence);
        col.currentH += (targetH - col.currentH) * 0.06;
        col.group.scale.y = col.currentH;
        col.group.position.y = col.currentH * 0.5;
      }

      datumFrame.rotation.y = Math.PI / 4 + elapsed * 0.08;
      datumFrame.position.y = 4.6 + Math.sin(elapsed * 0.7) * 0.18;
      outerDatum.rotation.y = -elapsed * 0.04;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      const loop = (now: number) => {
        rafId = requestAnimationFrame(loop);
        renderFrame(now);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      unitBox.dispose();
      unitEdges.dispose();
      frameGeo.dispose();
      outerFrameGeo.dispose();
      obsidianMat.dispose();
      brushedMat.dispose();
      hairlineEdgeMat.dispose();
      vermilionEdgeMat.dispose();
      frameMat.dispose();
      outerFrameMat.dispose();
      gridHelper.geometry.dispose();
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m: { dispose: () => void }) => m.dispose());
      } else {
        gridHelper.material.dispose();
      }
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 block h-screen w-screen"
      />
      {/* Subtle obsidian edge vignette for crisp text legibility on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.68) 42%, rgba(9,9,11,0.18) 76%, rgba(9,9,11,0.58) 100%), linear-gradient(180deg, rgba(9,9,11,0.55) 0%, transparent 25%, transparent 70%, rgba(9,9,11,0.95) 100%)",
        }}
      />
    </>
  );
}
