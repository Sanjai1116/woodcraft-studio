import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

function ChairScene({ variant = 0, color = "#c5aa8d", compact = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      compact ? 36 : 34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(5.2, 3.25, 6.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      const fallbackImages = [
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=88",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=88",
      ];
      const fallbackImage = fallbackImages[variant % fallbackImages.length];
      container.innerHTML = `<div class="scene-fallback"><img src="${fallbackImage}" alt="Furniture product preview"/><span>INTERACTIVE VIEW UNAVAILABLE ON THIS DEVICE</span></div>`;
      return () => { container.innerHTML = ""; };
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 1.05, 0);
    controls.autoRotate = !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    controls.autoRotateSpeed = compact ? 0.65 : 0.8;

    scene.add(new THREE.HemisphereLight("#fffaf2", "#9b8977", 2.1));

    const keyLight = new THREE.DirectionalLight("#fff5e7", 3.2);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#d8e0e0", 1.45);
    fillLight.position.set(-5, 3.5, -3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight("#f2d4b4", 1.4);
    rimLight.position.set(0, 4.5, -4);
    scene.add(rimLight);

    const wood = new THREE.MeshStandardMaterial({
      color: "#80583d",
      roughness: 0.42,
      metalness: 0.02,
    });
    const darkWood = new THREE.MeshStandardMaterial({
      color: "#493326",
      roughness: 0.48,
    });
    const fabric = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.86,
      metalness: 0,
    });
    const accentFabric = new THREE.MeshStandardMaterial({
      color: "#e1d2bf",
      roughness: 0.92,
    });
    const metal = new THREE.MeshStandardMaterial({
      color: "#a68c70",
      metalness: 0.58,
      roughness: 0.32,
    });

    const group = new THREE.Group();
    scene.add(group);

    function box(width, height, depth, x, y, z, material, radius = 0.07) {
      const safeRadius = Math.max(
        0.008,
        Math.min(radius, width / 4, height / 4, depth / 4)
      );
      const geometry = new RoundedBoxGeometry(
        width,
        height,
        depth,
        4,
        safeRadius
      );
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function cylinder(top, bottom, height, x, y, z, material, segments = 32) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(top, bottom, height, segments),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function leg(x, z, height = 0.82, material = wood, lean = 0) {
      const mesh = cylinder(0.043, 0.067, height, x, height / 2, z, material, 28);
      mesh.rotation.z = lean;
      return mesh;
    }

    function chair() {
      box(1.86, 0.22, 1.58, 0, 1.05, 0, wood, 0.07);
      box(1.76, 0.34, 1.48, 0, 1.27, 0, fabric, 0.13);
      box(1.76, 1.32, 0.28, 0, 1.95, -0.62, fabric, 0.12);
      box(1.72, 0.08, 0.12, 0, 1.52, -0.47, accentFabric, 0.035);
      box(0.15, 0.82, 1.4, -0.96, 1.63, 0, wood, 0.055);
      box(0.15, 0.82, 1.4, 0.96, 1.63, 0, wood, 0.055);
      box(0.19, 0.12, 1.35, -0.96, 2.05, 0, darkWood, 0.04);
      box(0.19, 0.12, 1.35, 0.96, 2.05, 0, darkWood, 0.04);
      leg(-0.76, 0.59, 0.84, wood, -0.045);
      leg(0.76, 0.59, 0.84, wood, 0.045);
      leg(-0.76, -0.59, 0.84, wood, -0.045);
      leg(0.76, -0.59, 0.84, wood, 0.045);
    }

    function diningTable() {
      box(3.15, 0.18, 2.05, 0, 1.72, 0, wood, 0.07);
      box(3.02, 0.055, 1.92, 0, 1.6, 0, darkWood, 0.025);
      leg(-1.2, -0.7, 1.58, wood, -0.025);
      leg(1.2, -0.7, 1.58, wood, 0.025);
      leg(-1.2, 0.7, 1.58, wood, -0.025);
      leg(1.2, 0.7, 1.58, wood, 0.025);
      box(2.5, 0.1, 0.1, 0, 1.25, 0, darkWood, 0.025);
    }

    function sofa() {
      box(2.82, 0.28, 1.25, 0, 0.95, 0, wood, 0.07);
      box(2.68, 0.38, 1.2, 0, 1.2, 0.04, fabric, 0.14);
      box(2.68, 1.08, 0.3, 0, 1.75, -0.49, fabric, 0.14);
      box(0.28, 0.78, 1.2, -1.3, 1.42, 0, fabric, 0.13);
      box(0.28, 0.78, 1.2, 1.3, 1.42, 0, fabric, 0.13);
      box(1.05, 0.42, 0.18, -0.64, 1.62, -0.25, accentFabric, 0.09);
      box(1.05, 0.42, 0.18, 0.64, 1.62, -0.25, accentFabric, 0.09);
      leg(-1.12, 0.43, 0.68);
      leg(1.12, 0.43, 0.68);
      leg(-1.12, -0.43, 0.68);
      leg(1.12, -0.43, 0.68);
    }

    function bench() {
      box(2.65, 0.2, 0.96, 0, 1.16, 0, wood, 0.06);
      box(2.55, 0.25, 0.9, 0, 1.38, 0, fabric, 0.12);
      leg(-1.02, -0.3, 1.03);
      leg(1.02, -0.3, 1.03);
      leg(-1.02, 0.3, 1.03);
      leg(1.02, 0.3, 1.03);
      box(2.2, 0.09, 0.09, 0, 0.58, 0, darkWood, 0.025);
    }

    function sideTable() {
      cylinder(0.88, 0.88, 0.17, 0, 1.55, 0, wood, 56);
      cylinder(0.19, 0.25, 1.42, 0, 0.78, 0, darkWood, 36);
      cylinder(0.58, 0.66, 0.12, 0, 0.08, 0, wood, 56);
      cylinder(0.72, 0.72, 0.035, 0, 1.65, 0, accentFabric, 56);
    }

    function lounge() {
      box(1.88, 0.22, 1.68, 0, 0.86, 0, wood, 0.07);
      box(1.78, 0.4, 1.6, 0, 1.12, 0, fabric, 0.15);
      box(1.76, 1.2, 0.3, 0, 1.7, -0.65, fabric, 0.14);
      box(0.17, 0.43, 1.42, -0.92, 1.25, 0, wood, 0.06);
      box(0.17, 0.43, 1.42, 0.92, 1.25, 0, wood, 0.06);
      leg(-0.72, 0.62, 0.82);
      leg(0.72, 0.62, 0.82);
      leg(-0.72, -0.62, 0.82);
      leg(0.72, -0.62, 0.82);
    }

    function stool() {
      cylinder(0.72, 0.72, 0.22, 0, 1.22, 0, fabric, 48);
      cylinder(0.7, 0.7, 0.07, 0, 1.08, 0, wood, 48);
      leg(-0.42, -0.4, 1.02);
      leg(0.42, -0.4, 1.02);
      leg(-0.42, 0.4, 1.02);
      leg(0.42, 0.4, 1.02);
      box(0.98, 0.08, 0.08, 0, 0.48, 0, darkWood, 0.025);
    }

    function cabinet() {
      box(2.2, 2, 0.86, 0, 1.1, 0, wood, 0.08);
      box(0.98, 1.62, 0.07, -0.52, 1.14, 0.47, fabric, 0.035);
      box(0.98, 1.62, 0.07, 0.52, 1.14, 0.47, fabric, 0.035);
      box(0.025, 1.7, 0.035, 0, 1.1, 0.51, darkWood, 0.01);
      cylinder(0.045, 0.045, 0.12, -0.08, 1.15, 0.55, metal, 20);
      cylinder(0.045, 0.045, 0.12, 0.08, 1.15, 0.55, metal, 20);
      leg(-0.85, 0.25, 0.2);
      leg(0.85, 0.25, 0.2);
      leg(-0.85, -0.25, 0.2);
      leg(0.85, -0.25, 0.2);
    }

    function coffeeTable() {
      box(2.5, 0.16, 1.55, 0, 1.05, 0, wood, 0.07);
      box(2.34, 0.035, 1.4, 0, 1.15, 0, accentFabric, 0.02);
      leg(-0.95, -0.52, 1);
      leg(0.95, -0.52, 1);
      leg(-0.95, 0.52, 1);
      leg(0.95, 0.52, 1);
    }

    function bed() {
      box(2.8, 0.26, 3.1, 0, 0.75, 0, wood, 0.08);
      box(2.72, 0.32, 3, 0, 0.98, 0, fabric, 0.14);
      box(2.8, 1.42, 0.22, 0, 1.42, -1.52, wood, 0.07);
      box(2.55, 0.22, 0.62, 0, 1.25, -0.94, accentFabric, 0.08);
      box(1.05, 0.2, 0.62, -0.65, 1.25, -0.98, fabric, 0.08);
      box(1.05, 0.2, 0.62, 0.65, 1.25, -0.98, fabric, 0.08);
      leg(-1.15, 1.25, 0.65);
      leg(1.15, 1.25, 0.65);
      leg(-1.15, -1.25, 0.65);
      leg(1.15, -1.25, 0.65);
    }

    const builders = [
      chair,
      diningTable,
      sofa,
      bench,
      sideTable,
      lounge,
      stool,
      cabinet,
      coffeeTable,
      bed,
    ];

    builders[variant]?.();

    const platformMaterial = new THREE.MeshStandardMaterial({
      color: "#eee7dc",
      roughness: 0.82,
      metalness: 0,
    });
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.42, 0.12, 72),
      platformMaterial
    );
    platform.position.y = -0.01;
    platform.receiveShadow = true;
    platform.castShadow = true;
    scene.add(platform);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(5.5, 72),
      new THREE.MeshStandardMaterial({ color: "#d9cfc1", roughness: 0.96 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.085;
    floor.receiveShadow = true;
    scene.add(floor);

    group.position.y = 0.1;

    let animationId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const render = () => {
      if (!isVisible || !isPageVisible) return;
      animationId = requestAnimationFrame(render);
      controls.update();
      renderer.render(scene, camera);
    };

    const startRendering = () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (isVisible && isPageVisible) render();
    };

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      startRendering();
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startRendering();
        else if (animationId) cancelAnimationFrame(animationId);
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startRendering();
      else if (animationId) cancelAnimationFrame(animationId);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startRendering();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      controls.dispose();

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, color, compact]);

  return <div className="three-scene" ref={mountRef} />;
}

export default ChairScene;
