/**
 * three-scene.js
 * Three.js scenes:
 *   1. Hero floating hearts & spheres (renders on #three-canvas)
 *   2. Gift box scene (renders on #gift-canvas)
 *
 * Loaded before main.js so the scenes are ready when main.js calls initHeroScene() / initGiftScene()
 */

// ================================================================
//   HERO SCENE — floating hearts, spheres, sparkles
// ================================================================
window.initHeroScene = function () {
  const canvas = document.getElementById("three-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  // ---- Lights ----
  const ambientLight = new THREE.AmbientLight(0xfff8f3, 1.2);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0xffc9b0, 2.5, 20);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xf7c6c7, 1.8, 15);
  pointLight2.position.set(-5, -3, 3);
  scene.add(pointLight2);

  // ---- Heart shape ----
  function createHeartShape(size) {
    const shape = new THREE.Shape();
    const s = size;
    shape.moveTo(0, s * 0.5);
    shape.bezierCurveTo(0, s * 0.9, -s * 0.75, s * 0.9, -s * 0.75, s * 0.4);
    shape.bezierCurveTo(-s * 0.75, 0, -s * 0.5, -s * 0.3, 0, -s * 0.5);
    shape.bezierCurveTo(s * 0.5, -s * 0.3, s * 0.75, 0, s * 0.75, s * 0.4);
    shape.bezierCurveTo(s * 0.75, s * 0.9, 0, s * 0.9, 0, s * 0.5);
    return shape;
  }

  const objects = [];

  // ---- Add hearts ----
  const heartColors = [0xffc9b0, 0xf7c6c7, 0xffd8c2, 0xd9a38f, 0xebd9cc];
  for (let i = 0; i < 7; i++) {
    const size = 0.22 + Math.random() * 0.3;
    const heartShape = createHeartShape(size);
    const extrudeSettings = { depth: size * 0.25, bevelEnabled: true, bevelThickness: size * 0.08, bevelSize: size * 0.06, bevelSegments: 4 };
    const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    geometry.center();
    const material = new THREE.MeshPhysicalMaterial({
      color: heartColors[i % heartColors.length],
      metalness: 0.0,
      roughness: 0.3,
      transmission: 0.15,
      transparent: true,
      opacity: 0.85,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 7,
      (Math.random() - 0.5) * 4 - 1
    );
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    const speed = { rx: (Math.random() - 0.5) * 0.008, ry: (Math.random() - 0.5) * 0.012, float: Math.random() * Math.PI * 2 };
    objects.push({ mesh, speed, baseY: mesh.position.y });
    scene.add(mesh);
  }

  // ---- Add glossy spheres ----
  const sphereColors = [0xffd8c2, 0xf7c6c7, 0xffffff, 0xebd9cc];
  for (let i = 0; i < 8; i++) {
    const r = 0.08 + Math.random() * 0.22;
    const geo = new THREE.SphereGeometry(r, 32, 32);
    const mat = new THREE.MeshPhysicalMaterial({
      color: sphereColors[i % sphereColors.length],
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.4,
      transparent: true,
      opacity: 0.75,
      envMapIntensity: 1,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 7,
      (Math.random() - 0.5) * 4 - 1
    );
    const speed = { rx: (Math.random() - 0.5) * 0.006, ry: (Math.random() - 0.5) * 0.009, float: Math.random() * Math.PI * 2 };
    objects.push({ mesh, speed, baseY: mesh.position.y });
    scene.add(mesh);
  }

  // ---- Sparkle points ----
  {
    const count = 60;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color: 0xd9a38f, size: 0.04, transparent: true, opacity: 0.6 });
    scene.add(new THREE.Points(geo, mat));
  }

  // ---- Mouse / device tilt parallax ----
  let mouseX = 0, mouseY = 0;
  let targetMouseX = 0, targetMouseY = 0;

  document.addEventListener("mousemove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  if (window.DeviceOrientationEvent) {
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma !== null) targetMouseX = e.gamma / 45;
      if (e.beta  !== null) targetMouseY = (e.beta - 45) / 45;
    });
  }

  // ---- Resize ----
  function onResize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", onResize);

  // ---- Animate ----
  let clock = new THREE.Clock();
  let raf;
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 1 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    objects.forEach((o, i) => {
      o.mesh.rotation.x += o.speed.rx;
      o.mesh.rotation.y += o.speed.ry;
      o.mesh.position.y = o.baseY + Math.sin(t * 0.6 + o.speed.float) * 0.4;
    });

    renderer.render(scene, camera);
  }
  animate();

  // Cleanup
  window._heroSceneCleanup = () => {
    cancelAnimationFrame(raf);
    renderer.dispose();
  };
};

// ================================================================
//   GIFT BOX SCENE
// ================================================================
window.initGiftScene = function (onOpenComplete) {
  const canvas = document.getElementById("gift-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const w = canvas.clientWidth, h = canvas.clientHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
  camera.position.set(0, 2, 7);
  camera.lookAt(0, 0, 0);

  // Lights
  scene.add(new THREE.AmbientLight(0xfff8f3, 1.2));
  const dirLight = new THREE.DirectionalLight(0xffc9b0, 1.5);
  dirLight.position.set(5, 8, 5);
  dirLight.castShadow = true;
  scene.add(dirLight);
  const fillLight = new THREE.PointLight(0xf7c6c7, 1.2, 20);
  fillLight.position.set(-4, 2, 4);
  scene.add(fillLight);

  // Materials
  const boxMat = new THREE.MeshPhysicalMaterial({
    color: 0xffc9b0, metalness: 0.0, roughness: 0.35, transmission: 0.05,
  });
  const ribbonMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff8f3, metalness: 0.1, roughness: 0.2,
  });
  const lidMat = new THREE.MeshPhysicalMaterial({
    color: 0xffbea4, metalness: 0.0, roughness: 0.3,
  });

  // Box body
  const boxGeo = new THREE.BoxGeometry(2.4, 1.6, 2.4);
  const boxMesh = new THREE.Mesh(boxGeo, boxMat);
  boxMesh.position.y = 0;
  boxMesh.castShadow = true;
  scene.add(boxMesh);

  // Ribbon horizontal
  const ribH = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.18, 0.18), ribbonMat);
  ribH.position.set(0, 0.5, 0);
  boxMesh.add(ribH);
  const ribV = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 2.42), ribbonMat);
  ribV.position.set(0, 0.5, 0);
  boxMesh.add(ribV);

  // Box lid (separate mesh so it can fly off)
  const lidGroup = new THREE.Group();
  const lidGeo = new THREE.BoxGeometry(2.52, 0.3, 2.52);
  const lid = new THREE.Mesh(lidGeo, lidMat);
  lid.position.y = 0;
  lidGroup.add(lid);

  // Ribbon on lid
  const ridH2 = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.19, 0.19), ribbonMat);
  lidGroup.add(ridH2);
  const ridV2 = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.19, 2.54), ribbonMat);
  lidGroup.add(ridV2);

  // Bow (four squished torus segments)
  for (let i = 0; i < 4; i++) {
    const torusGeo = new THREE.TorusGeometry(0.28, 0.07, 8, 20, Math.PI * 0.6);
    const torus = new THREE.Mesh(torusGeo, ribbonMat);
    torus.rotation.z = (i * Math.PI) / 2;
    torus.position.y = 0.19;
    torus.scale.y = 0.6;
    lidGroup.add(torus);
  }

  lidGroup.position.y = 0.95;
  scene.add(lidGroup);

  // Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff8f3, transparent: true, opacity: 0 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.8;
  floor.receiveShadow = true;
  scene.add(floor);

  // Idle rotation
  let opened = false;
  let raf;
  let mouseX = 0, targetMouseX = 0;

  document.addEventListener("mousemove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  });

  function animate() {
    raf = requestAnimationFrame(animate);
    mouseX += (targetMouseX - mouseX) * 0.05;
    if (!opened) {
      boxMesh.rotation.y  = mouseX * 0.4 + Date.now() * 0.0004;
      lidGroup.rotation.y = mouseX * 0.4 + Date.now() * 0.0004;
    }
    renderer.render(scene, camera);
  }
  animate();

  // Resize
  function onResize() {
    const nw = canvas.clientWidth, nh = canvas.clientHeight;
    renderer.setSize(nw, nh, false);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", onResize);

  // ---- Public open() function ----
  window.openGiftBox = function () {
    if (opened) return;
    opened = true;
    // Use GSAP if available
    if (window.gsap) {
      gsap.to(lidGroup.position, { y: 5, duration: 1.4, ease: "back.out(1.2)" });
      gsap.to(lidGroup.rotation, { x: -0.8, z: 0.3, duration: 1.4, ease: "back.out(1.2)" });
      // Light burst
      const burst = new THREE.PointLight(0xffffff, 0, 20);
      burst.position.set(0, 1, 0);
      scene.add(burst);
      gsap.to(burst, { intensity: 4, duration: 0.4, yoyo: true, repeat: 1,
        onComplete: () => { scene.remove(burst); if (onOpenComplete) onOpenComplete(); }
      });
    } else {
      lidGroup.position.y = 5;
      if (onOpenComplete) onOpenComplete();
    }
  };

  window._giftSceneCleanup = () => {
    cancelAnimationFrame(raf);
    renderer.dispose();
  };
};
