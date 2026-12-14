import * as THREE from 'three';
import { PhaseChangeId } from '../../types/science';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export interface StationSceneController {
  root: THREE.Group;
  update: (elapsed: number, dt: number, transitionRatio: number) => void;
  dispose: () => void;
}

function createGlassMaterial(isSoftwareGl: boolean, tintHex = 0xeaf6ff): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: tintHex,
    roughness: 0.06,
    metalness: 0.05,
    transmission: 0,
    transparent: true,
    opacity: isSoftwareGl ? 0.34 : 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 0.92,
    envMapIntensity: 1.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

function createIceMaterial(isSoftwareGl: boolean): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0xcbeeff,
    roughness: 0.16,
    metalness: 0.04,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.82 : 0.94,
    ior: 1.31,
    thickness: 0.6,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });
}

function createMetalMaterial(colorHex = 0x94a3b8, roughness = 0.25): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.85,
    roughness,
  });
}

function createBeveledDisk(radius: number, height: number): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius * 0.92, 0),
    new THREE.Vector2(radius, height * 0.25),
    new THREE.Vector2(radius, height * 0.75),
    new THREE.Vector2(radius * 0.92, height),
    new THREE.Vector2(0, height),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

function buildHeaterUnit(isSoftwareGl: boolean): {
  group: THREE.Group;
  coilMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.25 });
  const trimMat = createMetalMaterial(0xcbd5e1, 0.22);
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: 0xff5a1f,
    emissiveIntensity: 0,
    roughness: 0.4,
    metalness: 0.3,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.22, 32), bodyMat);
  base.position.y = 0.11;
  base.castShadow = !isSoftwareGl;
  base.receiveShadow = true;
  group.add(base);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.03, 12, 36), trimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.22;
  group.add(rim);

  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.05, 32), coilMat);
  plate.position.y = 0.245;
  group.add(plate);

  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.08, 16), trimMat);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(0.55, 0.11, 0.85);
  group.add(dial);

  return { group, coilMat };
}

function buildMencairModel(isSoftwareGl: boolean): StationSceneController {
  const root = new THREE.Group();
  const { group: heater, coilMat } = buildHeaterUnit(isSoftwareGl);
  root.add(heater);

  const glassMat = createGlassMaterial(isSoftwareGl, 0xe8f7ff);
  const iceMat = createIceMaterial(isSoftwareGl);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.76,
    clearcoat: 1.0,
  });

  // Deep glass beaker/bowl seated on heater top (y = 0.27)
  const dishPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.68, 0.0),
    new THREE.Vector2(0.84, 0.72),
    new THREE.Vector2(0.88, 0.75),
    new THREE.Vector2(0.84, 0.78),
    new THREE.Vector2(0.66, 0.05),
    new THREE.Vector2(0.0, 0.05),
  ];
  const dishGeo = new THREE.LatheGeometry(dishPoints, 36);
  const dish = new THREE.Mesh(dishGeo, glassMat);
  dish.position.y = 0.27;
  dish.renderOrder = 3;
  root.add(dish);

  const dishRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.85, 0.022, 10, 40),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.75 }),
  );
  dishRim.rotation.x = Math.PI / 2;
  dishRim.position.y = 1.03;
  dishRim.renderOrder = 4;
  root.add(dishRim);

  // Melted water pool inside dish
  const waterGeo = new THREE.CylinderGeometry(0.72, 0.64, 0.34, 32);
  waterGeo.translate(0, 0.17, 0);
  const waterPool = new THREE.Mesh(waterGeo, waterMat);
  waterPool.position.y = 0.31;
  waterPool.scale.set(1, 0.05, 1);
  root.add(waterPool);

  // Composite cluster of 4 faceted ice cubes
  const iceCluster = new THREE.Group();
  iceCluster.position.y = 0.32;
  const cubeConfigs = [
    { pos: [-0.2, 0.24, 0.1], size: [0.46, 0.46, 0.46], rot: [0.06, 0.3, -0.05] },
    { pos: [0.22, 0.22, -0.06], size: [0.42, 0.42, 0.42], rot: [-0.04, -0.4, 0.08] },
    { pos: [0.0, 0.54, 0.02], size: [0.38, 0.38, 0.38], rot: [0.15, 0.55, 0.1] },
    { pos: [-0.05, 0.2, -0.24], size: [0.34, 0.34, 0.34], rot: [0.02, 0.85, -0.08] },
  ];
  cubeConfigs.forEach((cfg) => {
    const geo = new THREE.BoxGeometry(cfg.size[0], cfg.size[1], cfg.size[2], 2, 2, 2);
    const mesh = new THREE.Mesh(geo, iceMat);
    mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    mesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    mesh.castShadow = !isSoftwareGl;
    iceCluster.add(mesh);
  });
  root.add(iceCluster);

  let smoothRatio = 0.2;

  return {
    root,
    update: (elapsed, dt, targetRatio) => {
      smoothRatio = THREE.MathUtils.damp(smoothRatio, targetRatio, 4.5, dt);
      coilMat.emissiveIntensity = THREE.MathUtils.clamp((smoothRatio - 0.15) * 1.4, 0, 1.2);

      const iceScale = THREE.MathUtils.clamp(1.0 - smoothRatio * 0.88, 0.08, 1);
      iceCluster.scale.setScalar(iceScale);
      iceCluster.position.y = 0.32 + Math.sin(elapsed * 2.2) * 0.015 * smoothRatio;
      iceCluster.visible = iceScale > 0.1;

      const waterHeightScale = THREE.MathUtils.clamp(0.05 + smoothRatio * 0.92, 0.04, 1);
      waterPool.scale.set(0.88 + smoothRatio * 0.12, waterHeightScale, 0.88 + smoothRatio * 0.12);
      waterPool.position.y = 0.31 + Math.sin(elapsed * 3) * 0.004 * smoothRatio;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

function buildMembekuModel(isSoftwareGl: boolean, graduatedTex: THREE.CanvasTexture): StationSceneController {
  const root = new THREE.Group();
  const cryoMat = createMetalMaterial(0x64748b, 0.3);
  const frostRingMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    roughness: 0.5,
    metalness: 0.1,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.15,
  });

  // Cooling cryo pad
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.04, 0.22, 32), cryoMat);
  pad.position.y = 0.11;
  pad.receiveShadow = true;
  root.add(pad);

  const chillRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.05, 12, 36), frostRingMat);
  chillRing.rotation.x = Math.PI / 2;
  chillRing.position.y = 0.23;
  root.add(chillRing);

  // Glass beaker
  const glassMat = createGlassMaterial(isSoftwareGl, 0xe8f6ff);
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.6, 1.25, 32, 1, true), glassMat);
  beaker.position.y = 0.86;
  beaker.renderOrder = 3;
  root.add(beaker);

  const beakerRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.02, 10, 36),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.78 }),
  );
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.y = 1.485;
  beakerRim.renderOrder = 4;
  root.add(beakerRim);

  const beakerMarkings = new THREE.Mesh(
    new THREE.CylinderGeometry(0.645, 0.605, 1.15, 32, 1, true),
    new THREE.MeshBasicMaterial({ map: graduatedTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  );
  beakerMarkings.position.y = 0.85;
  beakerMarkings.renderOrder = 4;
  root.add(beakerMarkings);

  // Liquid water core
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.12,
    transparent: true,
    opacity: 0.72,
  });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.54, 0.84, 30), liquidMat);
  liquid.position.y = 0.66;
  root.add(liquid);

  // Solidifying ice core & crystalline spires
  const iceMat = createIceMaterial(isSoftwareGl);
  const solidCore = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.55, 0.86, 10), iceMat);
  solidCore.position.y = 0.67;
  root.add(solidCore);

  const spireGroup = new THREE.Group();
  spireGroup.position.y = 1.08;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), iceMat);
    spire.scale.set(0.65, 1.6, 0.65);
    spire.position.set(Math.cos(angle) * 0.26, 0.08, Math.sin(angle) * 0.26);
    spire.rotation.set(Math.sin(angle) * 0.3, angle, Math.cos(angle) * 0.3);
    spireGroup.add(spire);
  }
  root.add(spireGroup);

  let smoothFreeze = 0.2;

  return {
    root,
    update: (elapsed, dt, freezeRatio) => {
      smoothFreeze = THREE.MathUtils.damp(smoothFreeze, freezeRatio, 4.0, dt);
      frostRingMat.emissiveIntensity = 0.1 + smoothFreeze * 0.65;

      liquid.visible = smoothFreeze < 0.88;
      liquidMat.opacity = THREE.MathUtils.clamp(0.75 * (1 - smoothFreeze * 0.75), 0.1, 0.75);

      solidCore.visible = smoothFreeze > 0.15;
      solidCore.scale.set(
        0.75 + smoothFreeze * 0.25,
        0.2 + smoothFreeze * 0.8,
        0.75 + smoothFreeze * 0.25,
      );

      spireGroup.visible = smoothFreeze > 0.35;
      const spireScale = THREE.MathUtils.clamp((smoothFreeze - 0.3) * 1.45, 0.01, 1.1);
      spireGroup.scale.setScalar(spireScale);
      spireGroup.rotation.y = elapsed * 0.08;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

function buildMenguapModel(
  isSoftwareGl: boolean,
  graduatedTex: THREE.CanvasTexture,
  particleTex: THREE.CanvasTexture,
): StationSceneController {
  const root = new THREE.Group();
  const { group: heater, coilMat } = buildHeaterUnit(isSoftwareGl);
  root.add(heater);

  const glassMat = createGlassMaterial(isSoftwareGl, 0xf0f9ff);
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.6, 1.24, 32, 1, true), glassMat);
  beaker.position.y = 0.89;
  beaker.renderOrder = 3;
  root.add(beaker);

  const beakerRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.02, 10, 36),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.78 }),
  );
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.y = 1.51;
  beakerRim.renderOrder = 4;
  root.add(beakerRim);

  const markings = new THREE.Mesh(
    new THREE.CylinderGeometry(0.625, 0.605, 1.15, 32, 1, true),
    new THREE.MeshBasicMaterial({ map: graduatedTex, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  );
  markings.position.y = 0.89;
  markings.renderOrder = 4;
  root.add(markings);

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.08,
    transparent: true,
    opacity: 0.78,
  });
  const waterGeo = new THREE.CylinderGeometry(0.56, 0.55, 0.86, 28);
  waterGeo.translate(0, 0.43, 0);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = 0.28;
  root.add(water);

  // Instanced rising bubbles inside the liquid
  const bubbleCount = 34;
  const bubbleGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.1,
    transparent: true,
    opacity: 0.75,
  });
  const bubbles = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
  bubbles.frustumCulled = false;
  root.add(bubbles);

  const bubbleSeeds = Array.from({ length: bubbleCount }, (_, i) => ({
    angle: (i * 2.399) % (Math.PI * 2),
    radius: 0.1 + ((i * 19) % 100) / 260,
    speed: 0.45 + ((i * 13) % 100) / 110,
    phase: (i / bubbleCount) * 1.0,
    scale: 0.65 + ((i * 7) % 10) * 0.08,
  }));

  // Instanced soft steam puffs above the beaker
  const steamCount = 26;
  const steamGeo = new THREE.PlaneGeometry(0.45, 0.45);
  const steamMat = new THREE.MeshBasicMaterial({
    map: particleTex,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const steam = new THREE.InstancedMesh(steamGeo, steamMat, steamCount);
  steam.frustumCulled = false;
  steam.renderOrder = 5;
  root.add(steam);

  const steamSeeds = Array.from({ length: steamCount }, (_, i) => ({
    angle: i * 1.7,
    radius: 0.06 + (i % 6) * 0.06,
    speed: 0.35 + (i % 5) * 0.09,
    phase: i / steamCount,
  }));

  let smoothRatio = 0.1;

  return {
    root,
    update: (elapsed, dt, heatRatio) => {
      smoothRatio = THREE.MathUtils.damp(smoothRatio, heatRatio, 4.0, dt);
      coilMat.emissiveIntensity = THREE.MathUtils.clamp(smoothRatio * 1.35, 0, 1.4);

      const waterLevel = 1.0 - smoothRatio * 0.42;
      water.scale.set(1, waterLevel, 1);

      const bubbleIntensity = THREE.MathUtils.clamp((smoothRatio - 0.2) * 1.25, 0, 1);
      bubbles.visible = bubbleIntensity > 0.04;
      const maxBubbleY = 0.28 + waterLevel * 0.8;

      for (let i = 0; i < bubbleCount; i++) {
        const s = bubbleSeeds[i];
        const t = (elapsed * s.speed * (0.4 + bubbleIntensity * 1.3) + s.phase) % 1;
        const y = THREE.MathUtils.lerp(0.32, maxBubbleY, t);
        const wobble = Math.sin(elapsed * 4 + i) * 0.03;
        _dummy.position.set(Math.cos(s.angle) * s.radius + wobble, y, Math.sin(s.angle) * s.radius);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(s.scale * bubbleIntensity * (0.6 + t * 0.5));
        _dummy.updateMatrix();
        bubbles.setMatrixAt(i, _dummy.matrix);
      }
      bubbles.instanceMatrix.needsUpdate = true;

      const steamIntensity = THREE.MathUtils.clamp((smoothRatio - 0.15) * 1.2, 0, 1);
      steam.visible = steamIntensity > 0.05;
      steamMat.opacity = steamIntensity * 0.58;

      for (let i = 0; i < steamCount; i++) {
        const s = steamSeeds[i];
        const t = (elapsed * s.speed * (0.45 + steamIntensity * 0.85) + s.phase) % 1;
        const y = THREE.MathUtils.lerp(1.25, 2.55, t);
        const drift = s.radius * (1 + t * 1.7);
        _dummy.position.set(
          Math.cos(s.angle + elapsed * 0.4) * drift,
          y,
          Math.sin(s.angle + elapsed * 0.4) * drift,
        );
        _dummy.rotation.set(0, elapsed * 0.4 + i, 0);
        _dummy.scale.setScalar((0.55 + t * 1.3) * (0.3 + steamIntensity * 0.8));
        _dummy.updateMatrix();
        steam.setMatrixAt(i, _dummy.matrix);
      }
      steam.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

function buildMengembunModel(isSoftwareGl: boolean): StationSceneController {
  const root = new THREE.Group();

  // Coaster base
  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.88, 0.1, 32),
    createMetalMaterial(0x94a3b8, 0.35),
  );
  coaster.position.y = 0.05;
  coaster.receiveShadow = true;
  root.add(coaster);

  // Chilled glass pitcher
  const glassMat = createGlassMaterial(isSoftwareGl, 0xe0f7ff);
  const pitcher = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.64, 1.48, 32, 1, true), glassMat);
  pitcher.position.y = 0.84;
  pitcher.renderOrder = 3;
  root.add(pitcher);

  const pitcherRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.02, 10, 36),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.78 }),
  );
  pitcherRim.rotation.x = Math.PI / 2;
  pitcherRim.position.y = 1.58;
  pitcherRim.renderOrder = 4;
  root.add(pitcherRim);

  // Handle on pitcher
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 12, 24, Math.PI), glassMat);
  handle.position.set(-0.62, 0.9, 0);
  handle.rotation.z = Math.PI / 2;
  root.add(handle);

  // Chilled water & floating ice inside
  const coldWater = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.59, 1.05, 28),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.1, transparent: true, opacity: 0.65 }),
  );
  coldWater.position.y = 0.64;
  root.add(coldWater);

  const iceMat = createIceMaterial(isSoftwareGl);
  const ice1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), iceMat);
  ice1.position.set(-0.14, 1.08, 0.08);
  ice1.rotation.set(0.3, 0.5, 0.1);
  root.add(ice1);
  const ice2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), iceMat);
  ice2.position.set(0.16, 1.1, -0.1);
  ice2.rotation.set(-0.2, 0.9, 0.4);
  root.add(ice2);

  // Instanced condensation droplets on outside wall
  const dropCount = 72;
  const dropGeo = new THREE.SphereGeometry(0.032, 10, 10);
  const dropMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    roughness: 0.05,
    metalness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
  });
  const drops = new THREE.InstancedMesh(dropGeo, dropMat, dropCount);
  drops.frustumCulled = false;
  drops.renderOrder = 4;
  root.add(drops);

  const dropSeeds = Array.from({ length: dropCount }, (_, i) => ({
    angle: (i * 2.39996) % (Math.PI * 2),
    baseY: 0.28 + ((i * 17) % 100) / 92,
    slideSpeed: 0.03 + ((i * 11) % 10) * 0.008,
    scale: 0.6 + ((i * 5) % 10) * 0.08,
    threshold: (i % 10) / 12,
  }));

  // Surrounding humid vapor motes
  const vaporCount = 28;
  const vaporGeo = new THREE.SphereGeometry(0.03, 8, 8);
  const vaporMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.5 });
  const vapors = new THREE.InstancedMesh(vaporGeo, vaporMat, vaporCount);
  vapors.frustumCulled = false;
  root.add(vapors);

  let smoothCool = 0.2;

  return {
    root,
    update: (elapsed, dt, coolRatio) => {
      smoothCool = THREE.MathUtils.damp(smoothCool, coolRatio, 4.0, dt);

      ice1.position.y = 1.06 + Math.sin(elapsed * 2) * 0.025;
      ice2.position.y = 1.08 + Math.cos(elapsed * 2.2) * 0.025;
      ice1.visible = smoothCool > 0.25;
      ice2.visible = smoothCool > 0.25;

      for (let i = 0; i < dropCount; i++) {
        const s = dropSeeds[i];
        const visibleScale = THREE.MathUtils.clamp((smoothCool - s.threshold * 0.65) * 1.6, 0, 1);
        const slideOffset = ((elapsed * s.slideSpeed * smoothCool) % 0.35);
        const y = Math.max(0.22, s.baseY - slideOffset);
        const r = THREE.MathUtils.lerp(0.64, 0.59, (y - 0.15) / 1.48);
        _dummy.position.set(Math.cos(s.angle) * r, y, Math.sin(s.angle) * r);
        _dummy.scale.set(s.scale * visibleScale, s.scale * 1.25 * visibleScale, s.scale * visibleScale);
        _dummy.updateMatrix();
        drops.setMatrixAt(i, _dummy.matrix);
      }
      drops.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < vaporCount; i++) {
        const angle = (i / vaporCount) * Math.PI * 2 + elapsed * 0.35;
        const radialPull = THREE.MathUtils.lerp(1.15, 0.72, ((elapsed * 0.25 + i * 0.13) % 1) * (0.3 + smoothCool * 0.7));
        const y = 0.4 + ((i * 19) % 100) / 90 + Math.sin(elapsed * 1.8 + i) * 0.08;
        _dummy.position.set(Math.cos(angle) * radialPull, y, Math.sin(angle) * radialPull);
        _dummy.scale.setScalar(0.75 + Math.sin(elapsed * 3 + i) * 0.2);
        _dummy.updateMatrix();
        vapors.setMatrixAt(i, _dummy.matrix);
      }
      vapors.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

function buildMenyublimModel(isSoftwareGl: boolean, particleTex: THREE.CanvasTexture): StationSceneController {
  const root = new THREE.Group();

  // Brass & ceramic platform
  const basePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.02, 0.16, 36),
    createMetalMaterial(0xd97706, 0.32),
  );
  basePlate.position.y = 0.08;
  basePlate.receiveShadow = true;
  root.add(basePlate);

  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.62, 0.08, 32),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }),
  );
  dish.position.y = 0.2;
  root.add(dish);

  // Glass bell jar
  const glassMat = createGlassMaterial(isSoftwareGl, 0xf3e8ff);
  const bellWall = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 1.05, 36, 1, true), glassMat);
  bellWall.position.y = 0.7;
  bellWall.renderOrder = 3;
  root.add(bellWall);

  const bellDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.84, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    glassMat,
  );
  bellDome.position.y = 1.22;
  bellDome.renderOrder = 3;
  root.add(bellDome);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), glassMat);
  knob.position.y = 2.1;
  root.add(knob);

  // Camphor tablets (kapur barus)
  const camphorMat = new THREE.MeshStandardMaterial({
    color: 0xfaf5ff,
    roughness: 0.65,
    metalness: 0.02,
    emissive: 0xede9fe,
    emissiveIntensity: 0.15,
  });
  const camphorGroup = new THREE.Group();
  camphorGroup.position.y = 0.24;
  const tabletGeo = createBeveledDisk(0.24, 0.13);
  const tab1 = new THREE.Mesh(tabletGeo, camphorMat);
  tab1.position.set(-0.22, 0, 0.12);
  const tab2 = new THREE.Mesh(tabletGeo, camphorMat);
  tab2.position.set(0.22, 0, -0.05);
  const tab3 = new THREE.Mesh(tabletGeo, camphorMat);
  tab3.position.set(-0.02, 0.12, -0.14);
  tab3.rotation.z = 0.18;
  camphorGroup.add(tab1, tab2, tab3);
  root.add(camphorGroup);

  // Swirling lavender aromatic vapor inside bell jar
  const vaporCount = 30;
  const vaporGeo = new THREE.PlaneGeometry(0.36, 0.36);
  const vaporMat = new THREE.MeshBasicMaterial({
    map: particleTex,
    color: 0xc4b5fd,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const vaporMesh = new THREE.InstancedMesh(vaporGeo, vaporMat, vaporCount);
  vaporMesh.frustumCulled = false;
  vaporMesh.renderOrder = 4;
  root.add(vaporMesh);

  let smoothRatio = 0.2;

  return {
    root,
    update: (elapsed, dt, heatRatio) => {
      smoothRatio = THREE.MathUtils.damp(smoothRatio, heatRatio, 3.8, dt);

      const camphorScale = THREE.MathUtils.clamp(1.05 - smoothRatio * 0.78, 0.22, 1.05);
      camphorGroup.scale.setScalar(camphorScale);

      vaporMat.opacity = 0.15 + smoothRatio * 0.6;
      for (let i = 0; i < vaporCount; i++) {
        const t = (elapsed * (0.22 + smoothRatio * 0.55) + i / vaporCount) % 1;
        const angle = elapsed * (0.6 + smoothRatio * 0.9) + i * 1.4;
        const r = 0.15 + Math.sin(t * Math.PI) * 0.42;
        const y = THREE.MathUtils.lerp(0.36, 1.72, t);
        _dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        _dummy.rotation.set(0, angle, 0);
        _dummy.scale.setScalar((0.45 + t * 0.85) * (0.35 + smoothRatio * 0.75));
        _dummy.updateMatrix();
        vaporMesh.setMatrixAt(i, _dummy.matrix);
      }
      vaporMesh.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

function buildMengkristalModel(isSoftwareGl: boolean): StationSceneController {
  const root = new THREE.Group();

  // Base pedestal
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.88, 0.96, 0.18, 32),
    createMetalMaterial(0x475569, 0.32),
  );
  base.position.y = 0.09;
  base.receiveShadow = true;
  root.add(base);

  // Glass chamber cylinder
  const glassMat = createGlassMaterial(isSoftwareGl, 0xe8f3ff);
  const chamber = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.56, 32, 1, true), glassMat);
  chamber.position.y = 0.96;
  chamber.renderOrder = 3;
  root.add(chamber);

  // Cold top cryo-collector plate
  const topCapMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.65,
    roughness: 0.25,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.1,
  });
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.18, 32), topCapMat);
  topCap.position.y = 1.82;
  root.add(topCap);

  // Growing frost crystal needles hanging from underside of top plate
  const crystalCount = 36;
  const crystalGeo = new THREE.OctahedronGeometry(0.08, 0);
  const crystalMat = createIceMaterial(isSoftwareGl);
  const crystals = new THREE.InstancedMesh(crystalGeo, crystalMat, crystalCount);
  crystals.frustumCulled = false;
  root.add(crystals);

  const crystalSeeds = Array.from({ length: crystalCount }, (_, i) => {
    const ring = i < 12 ? 0.22 : i < 24 ? 0.42 : 0.56;
    const angle = (i * 2.39996) % (Math.PI * 2);
    return {
      x: Math.cos(angle) * ring,
      z: Math.sin(angle) * ring,
      rotY: angle,
      rotZ: (Math.sin(i) * 0.25),
      maxLen: 1.5 + ((i * 7) % 10) * 0.22,
      threshold: (i % 8) / 11,
    };
  });

  // Floating gas particles inside chamber
  const gasCount = 26;
  const gasGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const gasMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.7 });
  const gasParticles = new THREE.InstancedMesh(gasGeo, gasMat, gasCount);
  gasParticles.frustumCulled = false;
  root.add(gasParticles);

  let smoothCool = 0.2;

  return {
    root,
    update: (elapsed, dt, coolRatio) => {
      smoothCool = THREE.MathUtils.damp(smoothCool, coolRatio, 4.0, dt);
      topCapMat.emissiveIntensity = 0.08 + smoothCool * 0.72;
      _color.setHex(0x64748b).lerp(new THREE.Color(0x38bdf8), smoothCool * 0.65);
      topCapMat.color.copy(_color);

      for (let i = 0; i < crystalCount; i++) {
        const s = crystalSeeds[i];
        const growth = THREE.MathUtils.clamp((smoothCool - s.threshold * 0.55) * 1.5, 0.001, 1);
        _dummy.position.set(s.x, 1.72 - growth * 0.14, s.z);
        _dummy.rotation.set(0, s.rotY, s.rotZ);
        _dummy.scale.set(0.6 * growth, s.maxLen * growth, 0.6 * growth);
        _dummy.updateMatrix();
        crystals.setMatrixAt(i, _dummy.matrix);
      }
      crystals.instanceMatrix.needsUpdate = true;

      gasMat.opacity = THREE.MathUtils.clamp(0.8 - smoothCool * 0.5, 0.15, 0.8);
      for (let i = 0; i < gasCount; i++) {
        const angle = elapsed * 0.7 + i * 1.1;
        const r = 0.18 + ((i * 13) % 100) / 240;
        const y = THREE.MathUtils.lerp(0.35, 1.55, (elapsed * 0.25 + i / gasCount) % 1);
        _dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(1 - smoothCool * 0.45);
        _dummy.updateMatrix();
        gasParticles.setMatrixAt(i, _dummy.matrix);
      }
      gasParticles.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
    },
  };
}

export function createStationModel(
  id: PhaseChangeId,
  isSoftwareGl: boolean,
  graduatedTex: THREE.CanvasTexture,
  particleTex: THREE.CanvasTexture,
): StationSceneController {
  switch (id) {
    case 'mencair':
      return buildMencairModel(isSoftwareGl);
    case 'membeku':
      return buildMembekuModel(isSoftwareGl, graduatedTex);
    case 'menguap':
      return buildMenguapModel(isSoftwareGl, graduatedTex, particleTex);
    case 'mengembun':
      return buildMengembunModel(isSoftwareGl);
    case 'menyublim':
      return buildMenyublimModel(isSoftwareGl, particleTex);
    case 'mengkristal':
      return buildMengkristalModel(isSoftwareGl);
  }
}
