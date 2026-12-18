
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

function ChairScene({ variant = 0, color = "#b87950", compact = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f1efeb");

    const camera = new THREE.PerspectiveCamera(
      compact ? 38 : 34,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(5, 3.2, 6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.23;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = true;
    controls.autoRotateSpeed = compact ? 1.5 : 1.1;
    controls.target.set(0, 1, 0);

    scene.add(new THREE.HemisphereLight("#ffffff", "#b8a99a", 2.1));

    const keyLight = new THREE.DirectionalLight("#ffffff", 3);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#f4d9bd", 1.5);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight("#ffffff", 1.5);
    rimLight.position.set(0, 4, -4);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const fabric = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.78,
      metalness: 0,
    });

    const wood = new THREE.MeshStandardMaterial({
      color: variant === 1 || variant === 7 ? "#593b2b" : "#895b3c",
      roughness: 0.48,
    });

    const dark = new THREE.MeshStandardMaterial({
      color: "#38332e",
      roughness: 0.6,
    });

    const metal = new THREE.MeshStandardMaterial({
      color: "#a58b70",
      metalness: 0.65,
      roughness: 0.3,
    });

    function box(w, h, d, x, y, z, material, bevel = false) {
      const geometry = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function cylinder(rt, rb, h, x, y, z, material, segments = 24) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(rt, rb, h, segments),
        material
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function leg(x, z, height = 0.85, material = wood) {
      const mesh = cylinder(0.045, 0.075, height, x, height / 2, z, material);
      mesh.rotation.z = x * 0.07;
      return mesh;
    }

    function chair() {
      box(1.85, 0.25, 1.55, 0, 1.05, 0, wood);
      box(1.78, 0.38, 1.48, 0, 1.28, 0, fabric);
      box(1.78, 1.35, 0.28, 0, 2, -0.63, fabric);

      box(0.15, 0.9, 1.42, -0.98, 1.62, 0, wood);
      box(0.15, 0.9, 1.42, 0.98, 1.62, 0, wood);
      box(0.18, 0.13, 1.35, -0.98, 2.08, 0, wood);
      box(0.18, 0.13, 1.35, 0.98, 2.08, 0, wood);

      leg(-0.78, 0.58);
      leg(0.78, 0.58);
      leg(-0.78, -0.58);
      leg(0.78, -0.58);
    }

    function diningTable() {
      box(3.1, 0.18, 2, 0, 1.7, 0, wood);
      leg(-1.22, -0.7, 1.6);
      leg(1.22, -0.7, 1.6);
      leg(-1.22, 0.7, 1.6);
      leg(1.22, 0.7, 1.6);
      box(2.55, 0.1, 0.1, 0, 1.28, 0, dark);
    }

    function sofa() {
      box(2.8, 0.3, 1.2, 0, 0.95, 0, wood);
      box(2.65, 0.38, 1.15, 0, 1.2, 0.05, fabric);
      box(2.65, 1.15, 0.28, 0, 1.8, -0.48, fabric);
      box(0.25, 0.85, 1.15, -1.32, 1.45, 0, fabric);
      box(0.25, 0.85, 1.15, 1.32, 1.45, 0, fabric);
      leg(-1.15, 0.4, 0.75);
      leg(1.15, 0.4, 0.75);
      leg(-1.15, -0.4, 0.75);
      leg(1.15, -0.4, 0.75);
      box(1.1, 0.12, 0.2, -0.62, 1.65, -0.25, fabric);
      box(1.1, 0.12, 0.2, 0.62, 1.65, -0.25, fabric);
    }

    function bench() {
      box(2.65, 0.22, 0.95, 0, 1.15, 0, wood);
      box(2.55, 0.28, 0.9, 0, 1.38, 0, fabric);
      leg(-1.05, -0.3, 1.05);
      leg(1.05, -0.3, 1.05);
      leg(-1.05, 0.3, 1.05);
      leg(1.05, 0.3, 1.05);
      box(2.2, 0.09, 0.09, 0, 0.62, 0, wood);
    }

    function sideTable() {
      cylinder(0.9, 0.9, 0.16, 0, 1.55, 0, wood, 48);
      cylinder(0.18, 0.25, 1.45, 0, 0.78, 0, wood, 32);
      cylinder(0.55, 0.65, 0.12, 0, 0.08, 0, dark, 48);
    }

    function lounge() {
      box(1.8, 0.25, 1.65, 0, 0.85, 0, wood);
      box(1.72, 0.42, 1.6, 0, 1.1, 0, fabric);
      box(1.72, 1.3, 0.28, 0, 1.72, -0.68, fabric);
      box(0.16, 0.45, 1.4, -0.92, 1.28, 0, wood);
      box(0.16, 0.45, 1.4, 0.92, 1.28, 0, wood);
      leg(-0.72, 0.62, 0.85);
      leg(0.72, 0.62, 0.85);
      leg(-0.72, -0.62, 0.85);
      leg(0.72, -0.62, 0.85);
    }

    function stool() {
      cylinder(0.72, 0.72, 0.22, 0, 1.2, 0, fabric, 48);
      leg(-0.4, -0.4, 1.1);
      leg(0.4, -0.4, 1.1);
      leg(-0.4, 0.4, 1.1);
      leg(0.4, 0.4, 1.1);
      box(0.95, 0.08, 0.08, 0, 0.48, 0, wood);
    }

    function cabinet() {
      box(2.2, 2, 0.85, 0, 1.1, 0, wood);
      box(0.98, 1.65, 0.06, -0.52, 1.13, 0.46, fabric);
      box(0.98, 1.65, 0.06, 0.52, 1.13, 0.46, fabric);
      cylinder(0.045, 0.045, 0.12, -0.08, 1.15, 0.52, metal);
      cylinder(0.045, 0.045, 0.12, 0.08, 1.15, 0.52, metal);
      leg(-0.85, 0.25, 0.2);
      leg(0.85, 0.25, 0.2);
      leg(-0.85, -0.25, 0.2);
      leg(0.85, -0.25, 0.2);
    }

    function coffeeTable() {
      box(2.5, 0.16, 1.55, 0, 1.05, 0, wood);
      leg(-0.95, -0.52, 1);
      leg(0.95, -0.52, 1);
      leg(-0.95, 0.52, 1);
      leg(0.95, 0.52, 1);
    }

    function bed() {
      box(2.8, 0.28, 3.1, 0, 0.75, 0, wood);
      box(2.72, 0.32, 3, 0, 0.98, 0, fabric);
      box(2.8, 1.45, 0.22, 0, 1.45, -1.52, wood);
      box(2.55, 0.24, 0.65, 0, 1.28, -0.92, fabric);
      box(1.05, 0.2, 0.65, -0.65, 1.25, -0.95, fabric);
      box(1.05, 0.2, 0.65, 0.65, 1.25, -0.95, fabric);
      leg(-1.15, 1.25, 0.7);
      leg(1.15, 1.25, 0.7);
      leg(-1.15, -1.25, 0.7);
      leg(1.15, -1.25, 0.7);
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

    // Display platform and soft studio floor
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.4, 0.12, 64),
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.72,
      })
    );
    platform.position.y = 0;
    platform.receiveShadow = true;
    platform.castShadow = true;
    scene.add(platform);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(5, 64),
      new THREE.MeshStandardMaterial({
        color: "#e9e5df",
        roughness: 0.95,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.07;
    floor.receiveShadow = true;
    scene.add(floor);

    group.position.y = 0.12;

    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      controls.dispose();

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((item) => item.dispose());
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
