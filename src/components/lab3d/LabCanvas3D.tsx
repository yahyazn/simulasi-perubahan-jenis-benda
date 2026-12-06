import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PhaseChangeStation } from '../../types/science';
import { createStationModel, StationSceneController } from './buildStationModels';
import {
  createContactShadowTexture,
  createGraduatedGlassTexture,
  createLabTileTexture,
  createSoftParticleTexture,
  createWoodBenchTexture,
} from './labTextures';

interface LabCanvas3DProps {
  station: PhaseChangeStation;
  temperature: number;
  resetSignal: number;
  activeHotspotId: string | null;
  onSelectHotspot: (id: string) => void;
  onWebglFallback: () => void;
}

const _projVec = new THREE.Vector3();
const _probeVec = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _targetSkyColor = new THREE.Color();
const _targetParticleColor = new THREE.Color();
const _deepIceColor = new THREE.Color(0x0c3c60);
const _coolIceColor = new THREE.Color(0x13629c);
const _normalSkyColor = new THREE.Color(0x1f7ec0);
const _twilightSkyColor = new THREE.Color(0x6d5f9e);
const _warmGoldColor = new THREE.Color(0xd96b1f);
const _hotTerracottaColor = new THREE.Color(0xa9320e);
const _particleCold = new THREE.Color(0xe0f7ff);
const _particleNormal = new THREE.Color(0xe0f2fe);
const _particleHot = new THREE.Color(0xfef08a);

function computeThermalColors(temp: number, outSky: THREE.Color, outParticle: THREE.Color) {
  if (temp <= 2) {
    const t = THREE.MathUtils.clamp((temp - -20) / 22, 0, 1);
    outSky.copy(_deepIceColor).lerp(_coolIceColor, t);
    outParticle.copy(_particleCold);
  } else if (temp <= 32) {
    const t = THREE.MathUtils.clamp((temp - 2) / 30, 0, 1);
    outSky.copy(_coolIceColor).lerp(_normalSkyColor, t);
    outParticle.copy(_particleCold).lerp(_particleNormal, t);
  } else if (temp <= 48) {
    const t = THREE.MathUtils.clamp((temp - 32) / 16, 0, 1);
    outSky.copy(_normalSkyColor).lerp(_twilightSkyColor, t);
    outParticle.copy(_particleNormal).lerp(_particleHot, t * 0.5);
  } else if (temp <= 68) {
    const t = THREE.MathUtils.clamp((temp - 48) / 20, 0, 1);
    outSky.copy(_twilightSkyColor).lerp(_warmGoldColor, t);
    outParticle.copy(_particleNormal).lerp(_particleHot, 0.5 + t * 0.5);
  } else {
    const t = THREE.MathUtils.clamp((temp - 68) / 42, 0, 1);
    outSky.copy(_warmGoldColor).lerp(_hotTerracottaColor, t);
    outParticle.copy(_particleHot);
  }
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const LabCanvas3D: React.FC<LabCanvas3DProps> = ({
  station,
  temperature,
  resetSignal,
  activeHotspotId,
  onSelectHotspot,
  onWebglFallback,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hotspotDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hotspotDotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hotspotLineBgRefs = useRef<Record<string, SVGLineElement | null>>({});
  const hotspotLineFgRefs = useRef<Record<string, SVGLineElement | null>>({});

  const stationRef = useRef(station);
  const tempRef = useRef(temperature);
  const fallbackRef = useRef(onWebglFallback);
  const cameraResetRequestedRef = useRef(false);

  stationRef.current = station;
  tempRef.current = temperature;
  fallbackRef.current = onWebglFallback;

  useEffect(() => {
    cameraResetRequestedRef.current = true;
  }, [resetSignal, station.id]);

  const sceneHooksRef = useRef<{
    switchStation: (s: PhaseChangeStation) => void;
  } | null>(null);

  useEffect(() => {
    sceneHooksRef.current?.switchStation(station);
  }, [station]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      fallbackRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.setSize(width, height, false);
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      fallbackRef.current();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0x1f7ec0);
    const initParticleColor = new THREE.Color(0xe0f2fe);
    computeThermalColors(tempRef.current, skyColor, initParticleColor);
    const fog = new THREE.FogExp2(skyColor.getHex(), 0.028);
    scene.background = skyColor;
    scene.fog = fog;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = roomEnvTexture;
    pmremGenerator.dispose();

    const baseCamOffset = new THREE.Vector3(2.85, 1.4, 3.55);
    const baseCamDir = baseCamOffset.clone().normalize();
    const baseCamDist = baseCamOffset.length();
    const defaultTarget = new THREE.Vector3(0, 0.85, 0);
    const defaultCamPos = new THREE.Vector3();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);

    const updateResponsiveCamera = (w: number, h: number) => {
      const safeW = Math.max(1, w);
      const safeH = Math.max(1, h);
      const aspect = safeW / safeH;
      camera.aspect = aspect;

      let targetDist = baseCamDist;
      if (safeW < 640) {
        // Pull camera back on portrait/narrow mobile screens and shift slightly left/down away from HUD & side slider
        const neededDist = 5.45 / (0.768 * Math.max(0.62, aspect));
        targetDist = THREE.MathUtils.clamp(neededDist, 6.2, 8.8);
        camera.setViewOffset(safeW, safeH, 26, -10, safeW, safeH);
      } else if (safeW < 1024 && aspect < 1.25) {
        const neededDist = 5.1 / (0.768 * Math.max(0.75, aspect));
        targetDist = THREE.MathUtils.clamp(neededDist, 5.2, 7.4);
        camera.clearViewOffset();
      } else {
        camera.clearViewOffset();
      }

      defaultCamPos.copy(defaultTarget).addScaledVector(baseCamDir, targetDist);
      camera.updateProjectionMatrix();
    };

    updateResponsiveCamera(width, height);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.2;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.enablePan = false;
    let userInteracted = false;
    controls.addEventListener('start', () => {
      userInteracted = true;
      cameraResetRequestedRef.current = false;
    });

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0xecd8c0, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.55);
    keyLight.position.set(4.5, 6.5, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.8);
    rimLight.position.set(-4.0, 3.5, -4.0);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const woodTex = createWoodBenchTexture(maxAniso);
    const tileTex = createLabTileTexture(maxAniso);
    const contactShadowTex = createContactShadowTexture();
    const graduatedTex = createGraduatedGlassTexture(maxAniso);
    const particleTex = createSoftParticleTexture();

    const floorGeo = new THREE.CircleGeometry(18, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.85,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.36;
    floor.receiveShadow = true;
    scene.add(floor);

    const pedestalGroup = new THREE.Group();
    const benchTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.82, 0.22, 48),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.62, metalness: 0.05 }),
    );
    benchTop.position.y = -0.11;
    benchTop.receiveShadow = true;
    benchTop.castShadow = !isSoftwareGl;
    pedestalGroup.add(benchTop);

    const benchPlinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.56, 0.16, 40),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5, metalness: 0.12 }),
    );
    benchPlinth.position.y = -0.28;
    benchPlinth.receiveShadow = true;
    pedestalGroup.add(benchPlinth);

    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 2.5),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.005;
    pedestalGroup.add(contactShadow);
    scene.add(pedestalGroup);

    // Thermal background ambient particles (frost crystals when cold, shimmer motes when hot)
    const bgParticleMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      roughness: 0.3,
      transparent: true,
      opacity: 0.65,
    });
    const bgMolecules = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.1, 1),
      bgParticleMat,
      24,
    );
    bgMolecules.frustumCulled = false;
    scene.add(bgMolecules);
    const bgDummy = new THREE.Object3D();

    let activeController: StationSceneController | null = null;
    const mountStation = (s: PhaseChangeStation) => {
      if (activeController) {
        scene.remove(activeController.root);
        activeController.dispose();
      }
      activeController = createStationModel(s.id, isSoftwareGl, graduatedTex, particleTex);
      scene.add(activeController.root);
    };

    mountStation(stationRef.current);
    sceneHooksRef.current = {
      switchStation: (s) => mountStation(s),
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let resizeRafId = 0;
    const applyResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      updateResponsiveCamera(w, h);
      if (!userInteracted) {
        camera.position.copy(defaultCamPos);
      }
      renderer.setSize(w, h, false);
    };
    const scheduleResize = () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        applyResize();
      });
    };
    window.addEventListener('resize', scheduleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function projectToScreen(wx: number, wy: number, wz: number, w: number, h: number, out: { x: number; y: number; z: number }) {
      _probeVec.set(wx, wy, wz).project(camera);
      out.x = ((_probeVec.x + 1) * 0.5) * w;
      out.y = ((-_probeVec.y + 1) * 0.5) * h;
      out.z = _probeVec.z;
    }

    const pTmp = { x: 0, y: 0, z: 0 };

    function updateHotspotPins(w: number, h: number) {
      const spots = stationRef.current.hotspots;
      if (spots.length === 0) return;

      const isNarrow = w < 640;
      const leftSafe = isNarrow ? 10 : 16;
      const rightSafe = w - (isNarrow ? 80 : 102);
      const topSafe = isNarrow ? 66 : 74;
      const bottomSafe = isNarrow ? 24 : 32;

      // Measure projected screen bounding box of the 3D apparatus + pedestal
      projectToScreen(0, 0.85, 0, w, h, pTmp);
      const cx = pTmp.x;

      _camRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
      _camUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

      projectToScreen(_camRight.x * -1.08, 0.85 + _camRight.y * -1.08, _camRight.z * -1.08, w, h, pTmp);
      const x1 = pTmp.x;
      projectToScreen(_camRight.x * 1.08, 0.85 + _camRight.y * 1.08, _camRight.z * 1.08, w, h, pTmp);
      const x2 = pTmp.x;
      const assetLeftX = Math.min(x1, x2);
      const assetRightX = Math.max(x1, x2);

      projectToScreen(0, 1.92, 0, w, h, pTmp);
      let assetTopY = pTmp.y;
      projectToScreen(0, -0.32, 0, w, h, pTmp);
      let assetBottomY = pTmp.y;
      projectToScreen(_camUp.x * 0.95, 0.85 + _camUp.y * 0.95, _camUp.z * 0.95, w, h, pTmp);
      assetTopY = Math.min(assetTopY, pTmp.y);
      assetBottomY = Math.max(assetBottomY, pTmp.y);
      projectToScreen(_camUp.x * -0.95, 0.85 + _camUp.y * -0.95, _camUp.z * -0.95, w, h, pTmp);
      assetTopY = Math.min(assetTopY, pTmp.y);
      assetBottomY = Math.max(assetBottomY, pTmp.y);

      const items = spots.map((spot, idx) => {
        const btn = hotspotDomRefs.current[spot.id];
        const dot = hotspotDotRefs.current[spot.id];
        const lineBg = hotspotLineBgRefs.current[spot.id];
        const lineFg = hotspotLineFgRefs.current[spot.id];
        _projVec.set(spot.worldPos[0], spot.worldPos[1], spot.worldPos[2]).project(camera);
        const ax = ((_projVec.x + 1) * 0.5) * w;
        const ay = ((-_projVec.y + 1) * 0.5) * h;
        const visible = _projVec.z <= 1;
        return { idx, spot, btn, dot, lineBg, lineFg, ax, ay, visible };
      });

      const fallbackPillW = isNarrow ? 136 : 164;
      const maxPillW = items.reduce(
        (acc, it) => Math.max(acc, it.btn?.offsetWidth || fallbackPillW),
        fallbackPillW,
      );
      const assetGap = isNarrow ? 18 : 28;
      const leftSpace = assetLeftX - leftSafe;
      const rightSpace = rightSafe - assetRightX;
      const canUseSideBySide =
        items.length === 2 &&
        leftSpace >= maxPillW + assetGap &&
        rightSpace >= maxPillW + assetGap;

      if (canUseSideBySide) {
        const sorted = [...items].sort((a, b) => a.ax - b.ax || a.idx - b.idx);
        sorted.forEach((it, rank) => {
          const { btn, dot, lineBg, lineFg, ax, ay, visible } = it;
          if (!btn || !dot || !lineBg || !lineFg) return;
          if (!visible) {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
            dot.style.opacity = '0';
            dot.style.pointerEvents = 'none';
            lineBg.style.opacity = '0';
            lineFg.style.opacity = '0';
            return;
          }

          const pillW = btn.offsetWidth || fallbackPillW;
          const halfH = (btn.offsetHeight || 28) * 0.5;
          const isLeft = rank === 0;
          const lx = isLeft
            ? THREE.MathUtils.clamp(assetLeftX - assetGap, leftSafe + pillW, cx - 40)
            : THREE.MathUtils.clamp(assetRightX + assetGap, cx + 40, rightSafe - pillW);
          const ly = THREE.MathUtils.clamp(ay, topSafe + halfH, h - bottomSafe - halfH);

          btn.style.transform = isLeft
            ? `translate3d(${lx}px, ${ly}px, 0) translate(-100%, -50%)`
            : `translate3d(${lx}px, ${ly}px, 0) translate(0%, -50%)`;
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';

          dot.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;
          dot.style.opacity = '1';
          dot.style.pointerEvents = 'auto';

          lineBg.setAttribute('x1', String(ax));
          lineBg.setAttribute('y1', String(ay));
          lineBg.setAttribute('x2', String(lx));
          lineBg.setAttribute('y2', String(ly));
          lineBg.style.opacity = '1';

          lineFg.setAttribute('x1', String(ax));
          lineFg.setAttribute('y1', String(ay));
          lineFg.setAttribute('x2', String(lx));
          lineFg.setAttribute('y2', String(ly));
          lineFg.style.opacity = '1';
        });
      } else {
        // Clear Top & Bottom placement so labels stay outside the 3D apparatus silhouette
        const sorted = [...items].sort((a, b) => a.ay - b.ay || a.idx - b.idx);
        let prevBottomEdge = topSafe;

        sorted.forEach((it, rank) => {
          const { btn, dot, lineBg, lineFg, ax, ay, visible } = it;
          if (!btn || !dot || !lineBg || !lineFg) return;
          if (!visible) {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
            dot.style.opacity = '0';
            dot.style.pointerEvents = 'none';
            lineBg.style.opacity = '0';
            lineFg.style.opacity = '0';
            return;
          }

          const pillW = btn.offsetWidth || fallbackPillW;
          const halfH = (btn.offsetHeight || 26) * 0.5;
          const minCenterX = leftSafe + pillW * 0.5;
          const maxCenterX = Math.max(minCenterX, rightSafe - pillW * 0.5);

          let ly: number;
          if (rank === 0) {
            const desiredTopY = assetTopY - (isNarrow ? 22 : 28);
            ly = THREE.MathUtils.clamp(
              desiredTopY,
              topSafe + halfH,
              Math.max(topSafe + halfH, h - bottomSafe - halfH - 44),
            );
            prevBottomEdge = ly + halfH;
          } else {
            const desiredBotY = assetBottomY + (isNarrow ? 20 : 26);
            const minLowerY = prevBottomEdge + 12 + halfH;
            ly = THREE.MathUtils.clamp(
              desiredBotY,
              Math.min(minLowerY, h - bottomSafe - halfH),
              h - bottomSafe - halfH,
            );
          }

          let lx = THREE.MathUtils.clamp(ax, minCenterX, maxCenterX);
          const overlapsApparatusBand =
            (rank === 0 && ly + halfH > assetTopY - 6) ||
            (rank > 0 && ly - halfH < assetBottomY + 6);
          if (overlapsApparatusBand) {
            // Nudge horizontally toward whichever side of the stage has more breathing room
            const midStage = (leftSafe + rightSafe) * 0.5;
            lx = cx <= midStage ? maxCenterX : minCenterX;
          }

          const edgeY = ay >= ly ? ly + halfH : ly - halfH;

          btn.style.transform = `translate3d(${lx}px, ${ly}px, 0) translate(-50%, -50%)`;
          btn.style.opacity = '1';
          btn.style.pointerEvents = 'auto';

          dot.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;
          dot.style.opacity = '1';
          dot.style.pointerEvents = 'auto';

          lineBg.setAttribute('x1', String(ax));
          lineBg.setAttribute('y1', String(ay));
          lineBg.setAttribute('x2', String(lx));
          lineBg.setAttribute('y2', String(edgeY));
          lineBg.style.opacity = '1';

          lineFg.setAttribute('x1', String(ax));
          lineFg.setAttribute('y1', String(ay));
          lineFg.setAttribute('x2', String(lx));
          lineFg.setAttribute('y2', String(edgeY));
          lineFg.style.opacity = '1';
        });
      }
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (cameraResetRequestedRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 5, dt);
        if (camera.position.distanceTo(defaultCamPos) < 0.03) {
          cameraResetRequestedRef.current = false;
        }
      }

      controls.update();

      const curStation = stationRef.current;
      const curTemp = tempRef.current;
      const norm = THREE.MathUtils.clamp(
        (curTemp - curStation.minTemp) / (curStation.maxTemp - curStation.minTemp),
        0,
        1,
      );
      const transitionRatio = curStation.heatFlow === 'menyerap' ? norm : 1 - norm;
      activeController?.update(elapsed, dt, transitionRatio);

      // Smoothly transition sky, fog, and thermal ambient particles based on temperature
      computeThermalColors(curTemp, _targetSkyColor, _targetParticleColor);
      const dampAlpha = 1 - Math.exp(-3.5 * dt);
      skyColor.lerp(_targetSkyColor, dampAlpha);
      fog.color.copy(skyColor);
      bgParticleMat.color.lerp(_targetParticleColor, dampAlpha);

      const driftDir = curTemp <= 4 ? -1 : curTemp >= 35 ? 1 : 0.15;
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2 + elapsed * 0.07;
        const dist = 4.6 + (i % 4) * 1.15;
        const cycle = ((elapsed * 0.12 * driftDir + i / 24) % 1 + 1) % 1;
        const yPos = 0.4 + cycle * 3.4;
        bgDummy.position.set(Math.cos(ang) * dist, yPos, Math.sin(ang) * dist);
        bgDummy.rotation.set(elapsed * 0.3 + i, elapsed * 0.2, 0);
        bgDummy.scale.setScalar(0.65 + (i % 3) * 0.24);
        bgDummy.updateMatrix();
        bgMolecules.setMatrixAt(i, bgDummy.matrix);
      }
      bgMolecules.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      updateHotspotPins(container?.clientWidth || 1, container?.clientHeight || 1);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      clearTimeout(frameId);
      window.removeEventListener('resize', scheduleResize);
      resizeObserver?.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      activeController?.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      pedestalGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
      bgMolecules.geometry.dispose();
      bgParticleMat.dispose();
      woodTex.dispose();
      tileTex.dispose();
      contactShadowTex.dispose();
      graduatedTex.dispose();
      particleTex.dispose();
      roomEnvTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Projected 3D Hotspot Callouts with Leader Lines & Anchor Dots */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {station.hotspots.map((spot) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <g key={`line-${spot.id}`}>
                <line
                  ref={(el) => {
                    hotspotLineBgRefs.current[spot.id] = el;
                  }}
                  stroke="rgba(255, 255, 255, 0.9)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
                <line
                  ref={(el) => {
                    hotspotLineFgRefs.current[spot.id] = el;
                  }}
                  stroke={isSelected ? '#0369A1' : '#334155'}
                  strokeWidth="1.75"
                  strokeDasharray={isSelected ? undefined : '4 3'}
                  strokeLinecap="round"
                  style={{ opacity: 0 }}
                />
              </g>
            );
          })}
        </svg>

        {station.hotspots.map((spot) => {
          const isSelected = activeHotspotId === spot.id;
          return (
            <React.Fragment key={spot.id}>
              <button
                ref={(el) => {
                  hotspotDotRefs.current[spot.id] = el;
                }}
                type="button"
                aria-label={`Titik ${spot.label}`}
                onClick={() => onSelectHotspot(isSelected ? '' : spot.id)}
                style={{ left: 0, top: 0, opacity: 0 }}
                className={`pointer-events-auto absolute h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm transition-colors ${
                  isSelected ? 'bg-orange-500 ring-2 ring-orange-200' : 'bg-sky-600 hover:bg-sky-500'
                }`}
              />
              <button
                ref={(el) => {
                  hotspotDomRefs.current[spot.id] = el;
                }}
                type="button"
                onClick={() => onSelectHotspot(isSelected ? '' : spot.id)}
                style={{ left: 0, top: 0, opacity: 0 }}
                className={`pointer-events-auto absolute flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-extrabold shadow-md transition-colors whitespace-nowrap sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                  isSelected
                    ? 'border-sky-800 bg-sky-700 text-white'
                    : 'border-slate-300 bg-white/95 text-slate-900 hover:border-sky-500 hover:bg-sky-50'
                }`}
              >
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold ${
                    isSelected ? 'bg-white text-sky-800' : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  ?
                </span>
                <span>{spot.label}</span>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
