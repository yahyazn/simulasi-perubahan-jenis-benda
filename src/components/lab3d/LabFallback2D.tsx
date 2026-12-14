import React, { useEffect, useRef } from 'react';
import { PhaseChangeStation } from '../../types/science';

interface LabFallback2DProps {
  station: PhaseChangeStation;
  temperature: number;
  resetSignal?: number;
  activeHotspotId: string | null;
  onSelectHotspot: (id: string) => void;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  depth: number;
  scale: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgbStr(c: [number, number, number], alpha = 1) {
  return alpha >= 1
    ? `rgb(${c[0]}, ${c[1]}, ${c[2]})`
    : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

const DEEP_ICE: [number, number, number] = [12, 60, 96];
const COOL_ICE: [number, number, number] = [19, 98, 156];
const NORMAL_SKY: [number, number, number] = [31, 126, 192];
const TWILIGHT_SKY: [number, number, number] = [109, 95, 158];
const WARM_GOLD: [number, number, number] = [217, 107, 31];
const HOT_TERRA: [number, number, number] = [169, 50, 14];

const PARTICLE_COLD: [number, number, number] = [224, 247, 255];
const PARTICLE_NORMAL: [number, number, number] = [224, 242, 254];
const PARTICLE_HOT: [number, number, number] = [254, 240, 138];

function getThermalColors(temp: number): {
  sky: [number, number, number];
  particle: [number, number, number];
} {
  if (temp <= 2) {
    const t = clamp((temp - -20) / 22, 0, 1);
    return { sky: lerpRgb(DEEP_ICE, COOL_ICE, t), particle: PARTICLE_COLD };
  }
  if (temp <= 32) {
    const t = clamp((temp - 2) / 30, 0, 1);
    return {
      sky: lerpRgb(COOL_ICE, NORMAL_SKY, t),
      particle: lerpRgb(PARTICLE_COLD, PARTICLE_NORMAL, t),
    };
  }
  if (temp <= 48) {
    const t = clamp((temp - 32) / 16, 0, 1);
    return {
      sky: lerpRgb(NORMAL_SKY, TWILIGHT_SKY, t),
      particle: lerpRgb(PARTICLE_NORMAL, PARTICLE_HOT, t * 0.5),
    };
  }
  if (temp <= 68) {
    const t = clamp((temp - 48) / 20, 0, 1);
    return {
      sky: lerpRgb(TWILIGHT_SKY, WARM_GOLD, t),
      particle: lerpRgb(PARTICLE_NORMAL, PARTICLE_HOT, 0.5 + t * 0.5),
    };
  }
  const t = clamp((temp - 68) / 42, 0, 1);
  return {
    sky: lerpRgb(WARM_GOLD, HOT_TERRA, t),
    particle: PARTICLE_HOT,
  };
}

export const LabFallback2D: React.FC<LabFallback2DProps> = ({
  station,
  temperature,
  resetSignal = 0,
  activeHotspotId,
  onSelectHotspot,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hotspotDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hotspotDotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hotspotLineBgRefs = useRef<Record<string, SVGLineElement | null>>({});
  const hotspotLineFgRefs = useRef<Record<string, SVGLineElement | null>>({});

  const stationRef = useRef(station);
  const tempRef = useRef(temperature);
  stationRef.current = station;
  tempRef.current = temperature;

  const camStateRef = useRef({
    yaw: 0.68,
    pitch: 0.3,
    dist: 4.9,
    targetYaw: 0.68,
    targetPitch: 0.3,
    targetDist: 4.9,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const cam = camStateRef.current;
    cam.targetYaw = 0.68;
    cam.targetPitch = 0.3;
    cam.targetDist = 4.9;
  }, [resetSignal, station.id]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const rawCtx = canvas.getContext('2d');
    if (!rawCtx) return;
    const ctx: CanvasRenderingContext2D = rawCtx;

    let disposed = false;
    let rafId = 0;
    let width = container.clientWidth || 640;
    let height = container.clientHeight || 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(container);
    window.addEventListener('resize', resize);

    const onPointerDown = (e: PointerEvent) => {
      const cam = camStateRef.current;
      cam.dragging = true;
      cam.lastX = e.clientX;
      cam.lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const cam = camStateRef.current;
      if (!cam.dragging) return;
      const dx = e.clientX - cam.lastX;
      const dy = e.clientY - cam.lastY;
      cam.lastX = e.clientX;
      cam.lastY = e.clientY;
      cam.targetYaw -= dx * 0.008;
      cam.targetPitch = clamp(cam.targetPitch + dy * 0.006, 0.08, 1.15);
    };

    const onPointerUp = (e: PointerEvent) => {
      camStateRef.current.dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const cam = camStateRef.current;
      cam.targetDist = clamp(cam.targetDist + e.deltaY * 0.004, 3.1, 8.2);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    const targetY = 0.86;
    const bgCount = 26;
    let smoothRatio = 0.25;
    let curSky: [number, number, number] = [31, 126, 192];
    let curParticle: [number, number, number] = [224, 242, 254];
    let lastTime = performance.now();

    function project3D(
      x: number,
      y: number,
      z: number,
      yaw: number,
      pitch: number,
      dist: number,
    ): ProjectedPoint {
      const isNarrow = width < 640;
      const effectiveDist = isNarrow ? dist * 1.32 : dist;
      const focal = Math.min(width, height) * 1.15;
      const centerX = isNarrow ? width * 0.44 : width * 0.5;
      const centerY = height * 0.52;

      const py = y - targetY;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const ry = py * cosP - rz * sinP;
      const finalZ = py * sinP + rz * cosP;

      const camZ = effectiveDist - finalZ;
      const safeZ = Math.max(0.4, camZ);
      const scale = focal / safeZ;

      return {
        sx: centerX + rx * scale,
        sy: centerY - ry * scale,
        depth: safeZ,
        scale,
      };
    }

    function draw3DRing(
      y: number,
      r: number,
      yaw: number,
      pitch: number,
      dist: number,
      segments = 28,
    ) {
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const p = project3D(Math.cos(a) * r, y, Math.sin(a) * r, yaw, pitch, dist);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
    }

    function drawCylinder3D(
      yBottom: number,
      yTop: number,
      rBottom: number,
      rTop: number,
      yaw: number,
      pitch: number,
      dist: number,
      sideFill: string | CanvasGradient,
      topFill: string | CanvasGradient,
      strokeColor?: string,
      sideAlpha = 1,
      isGlass = false,
    ) {
      const segs = 32;
      const topPts: ProjectedPoint[] = [];
      const botPts: ProjectedPoint[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        topPts.push(project3D(Math.cos(a) * rTop, yTop, Math.sin(a) * rTop, yaw, pitch, dist));
        botPts.push(project3D(Math.cos(a) * rBottom, yBottom, Math.sin(a) * rBottom, yaw, pitch, dist));
      }

      // Draw cylinder body quads sorted back-to-front
      const quads = [];
      for (let i = 0; i < segs; i++) {
        const next = (i + 1) % segs;
        const avgDepth = (topPts[i].depth + topPts[next].depth + botPts[i].depth + botPts[next].depth) * 0.25;
        quads.push({ i, next, avgDepth });
      }
      quads.sort((a, b) => b.avgDepth - a.avgDepth);

      ctx.save();
      ctx.globalAlpha = sideAlpha;
      for (const q of quads) {
        ctx.beginPath();
        ctx.moveTo(topPts[q.i].sx, topPts[q.i].sy);
        ctx.lineTo(topPts[q.next].sx, topPts[q.next].sy);
        ctx.lineTo(botPts[q.next].sx, botPts[q.next].sy);
        ctx.lineTo(botPts[q.i].sx, botPts[q.i].sy);
        ctx.closePath();
        ctx.fillStyle = sideFill;
        ctx.fill();
      }
      ctx.restore();

      // Top cap
      ctx.beginPath();
      topPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
      ctx.closePath();
      ctx.fillStyle = topFill;
      ctx.fill();
      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = isGlass ? 2.1 : 1.6;
        ctx.stroke();
      }

      // Bottom rim arc + vertical glass silhouette edges & specular highlight
      if (strokeColor) {
        draw3DRing(yBottom, rBottom, yaw, pitch, dist, 28);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = isGlass ? 1.8 : 1.4;
        ctx.stroke();

        if (isGlass) {
          let minIdx = 0;
          let maxIdx = 0;
          for (let i = 1; i < segs; i++) {
            if (topPts[i].sx < topPts[minIdx].sx) minIdx = i;
            if (topPts[i].sx > topPts[maxIdx].sx) maxIdx = i;
          }
          ctx.beginPath();
          ctx.moveTo(topPts[minIdx].sx, topPts[minIdx].sy);
          ctx.lineTo(botPts[minIdx].sx, botPts[minIdx].sy);
          ctx.moveTo(topPts[maxIdx].sx, topPts[maxIdx].sy);
          ctx.lineTo(botPts[maxIdx].sx, botPts[maxIdx].sy);
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = 2.1;
          ctx.stroke();

          // Glossy front-left vertical highlight streak on glass wall
          const hlIdx = (minIdx + 4) % segs;
          ctx.beginPath();
          ctx.moveTo(lerp(topPts[hlIdx].sx, botPts[hlIdx].sx, 0.08), lerp(topPts[hlIdx].sy, botPts[hlIdx].sy, 0.08));
          ctx.lineTo(lerp(topPts[hlIdx].sx, botPts[hlIdx].sx, 0.92), lerp(topPts[hlIdx].sy, botPts[hlIdx].sy, 0.92));
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }
    }

    function drawIceCube3D(
      cx: number,
      cy: number,
      cz: number,
      half: number,
      rotY: number,
      yaw: number,
      pitch: number,
      dist: number,
    ) {
      const verts: [number, number, number][] = [
        [-half, -half, -half],
        [half, -half, -half],
        [half, -half, half],
        [-half, -half, half],
        [-half, half, -half],
        [half, half, -half],
        [half, half, half],
        [-half, half, half],
      ];
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);
      const proj = verts.map(([vx, vy, vz]) => {
        const wx = cx + vx * cosR - vz * sinR;
        const wz = cz + vx * sinR + vz * cosR;
        return project3D(wx, cy + vy, wz, yaw, pitch, dist);
      });

      const faces: { idx: [number, number, number, number]; shade: string }[] = [
        { idx: [4, 5, 6, 7], shade: 'rgba(235, 248, 255, 0.92)' },
        { idx: [0, 1, 2, 3], shade: 'rgba(147, 197, 253, 0.78)' },
        { idx: [0, 1, 5, 4], shade: 'rgba(186, 230, 253, 0.82)' },
        { idx: [1, 2, 6, 5], shade: 'rgba(224, 242, 254, 0.88)' },
        { idx: [2, 3, 7, 6], shade: 'rgba(125, 211, 252, 0.80)' },
        { idx: [3, 0, 4, 7], shade: 'rgba(165, 222, 254, 0.85)' },
      ];

      const sortedFaces = faces
        .map((f) => ({
          ...f,
          depth:
            (proj[f.idx[0]].depth +
              proj[f.idx[1]].depth +
              proj[f.idx[2]].depth +
              proj[f.idx[3]].depth) *
            0.25,
        }))
        .sort((a, b) => b.depth - a.depth);

      for (const f of sortedFaces) {
        ctx.beginPath();
        f.idx.forEach((vi, k) =>
          k === 0 ? ctx.moveTo(proj[vi].sx, proj[vi].sy) : ctx.lineTo(proj[vi].sx, proj[vi].sy),
        );
        ctx.closePath();
        ctx.fillStyle = f.shade;
        ctx.fill();
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    function updateHotspots(yaw: number, pitch: number, dist: number) {
      const spots = stationRef.current.hotspots;
      if (spots.length === 0) return;

      const isNarrow = width < 640;
      const leftSafe = isNarrow ? 10 : 16;
      const rightSafe = width - (isNarrow ? 80 : 102);
      const topSafe = isNarrow ? 66 : 74;
      const bottomSafe = isNarrow ? 24 : 32;

      const centerP = project3D(0, 0.86, 0, yaw, pitch, dist);
      const topP = project3D(0, 1.88, 0, yaw, pitch, dist);
      const botP = project3D(0, -0.25, 0, yaw, pitch, dist);
      const sideR = 0.95;
      const leftP = project3D(-Math.cos(yaw) * sideR, 0.86, Math.sin(yaw) * sideR, yaw, pitch, dist);
      const rightP = project3D(Math.cos(yaw) * sideR, 0.86, -Math.sin(yaw) * sideR, yaw, pitch, dist);

      const assetLeftX = Math.min(leftP.sx, rightP.sx);
      const assetRightX = Math.max(leftP.sx, rightP.sx);
      const assetTopY = Math.min(topP.sy, botP.sy);
      const assetBottomY = Math.max(topP.sy, botP.sy);

      const items = spots.map((spot, idx) => {
        const p = project3D(spot.worldPos[0], spot.worldPos[1], spot.worldPos[2], yaw, pitch, dist);
        return {
          idx,
          spot,
          btn: hotspotDomRefs.current[spot.id],
          dot: hotspotDotRefs.current[spot.id],
          lineBg: hotspotLineBgRefs.current[spot.id],
          lineFg: hotspotLineFgRefs.current[spot.id],
          ax: p.sx,
          ay: p.sy,
        };
      });

      const fallbackPillW = isNarrow ? 136 : 164;
      const maxPillW = items.reduce(
        (acc, it) => Math.max(acc, it.btn?.offsetWidth || fallbackPillW),
        fallbackPillW,
      );
      const assetGap = isNarrow ? 18 : 26;
      const canUseSideBySide =
        items.length === 2 &&
        assetLeftX - leftSafe >= maxPillW + assetGap &&
        rightSafe - assetRightX >= maxPillW + assetGap;

      if (canUseSideBySide) {
        const sorted = [...items].sort((a, b) => a.ax - b.ax || a.idx - b.idx);
        sorted.forEach((it, rank) => {
          const { btn, dot, lineBg, lineFg, ax, ay } = it;
          if (!btn || !dot || !lineBg || !lineFg) return;
          const pillW = btn.offsetWidth || fallbackPillW;
          const halfH = (btn.offsetHeight || 28) * 0.5;
          const isLeft = rank === 0;
          const lx = isLeft
            ? clamp(assetLeftX - assetGap, leftSafe + pillW, centerP.sx - 40)
            : clamp(assetRightX + assetGap, centerP.sx + 40, rightSafe - pillW);
          const ly = clamp(ay, topSafe + halfH, height - bottomSafe - halfH);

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
        const sorted = [...items].sort((a, b) => a.ay - b.ay || a.idx - b.idx);
        let prevBottomEdge = topSafe;

        sorted.forEach((it, rank) => {
          const { btn, dot, lineBg, lineFg, ax, ay } = it;
          if (!btn || !dot || !lineBg || !lineFg) return;
          const pillW = btn.offsetWidth || fallbackPillW;
          const halfH = (btn.offsetHeight || 26) * 0.5;
          const minCenterX = leftSafe + pillW * 0.5;
          const maxCenterX = Math.max(minCenterX, rightSafe - pillW * 0.5);

          let ly: number;
          if (rank === 0) {
            const desiredTopY = assetTopY - (isNarrow ? 20 : 26);
            ly = clamp(
              desiredTopY,
              topSafe + halfH,
              Math.max(topSafe + halfH, height - bottomSafe - halfH - 44),
            );
            prevBottomEdge = ly + halfH;
          } else {
            const desiredBotY = assetBottomY + (isNarrow ? 20 : 26);
            const minLowerY = prevBottomEdge + 12 + halfH;
            ly = clamp(desiredBotY, Math.min(minLowerY, height - bottomSafe - halfH), height - bottomSafe - halfH);
          }

          let lx = clamp(ax, minCenterX, maxCenterX);
          const overlapsApparatusBand =
            (rank === 0 && ly + halfH > assetTopY - 6) ||
            (rank > 0 && ly - halfH < assetBottomY + 6);
          if (overlapsApparatusBand) {
            const midStage = (leftSafe + rightSafe) * 0.5;
            lx = centerP.sx <= midStage ? maxCenterX : minCenterX;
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

    const startTime = performance.now();

    function frame(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const cam = camStateRef.current;
      const camAlpha = 1 - Math.exp(-8 * dt);
      cam.yaw = lerp(cam.yaw, cam.targetYaw, camAlpha);
      cam.pitch = lerp(cam.pitch, cam.targetPitch, camAlpha);
      cam.dist = lerp(cam.dist, cam.targetDist, camAlpha);

      const curStation = stationRef.current;
      const curTemp = tempRef.current;
      const norm = clamp(
        (curTemp - curStation.minTemp) / (curStation.maxTemp - curStation.minTemp),
        0,
        1,
      );
      const targetRatio = curStation.heatFlow === 'menyerap' ? norm : 1 - norm;
      smoothRatio = lerp(smoothRatio, targetRatio, 1 - Math.exp(-4.2 * dt));

      const targetColors = getThermalColors(curTemp);
      const colorAlpha = 1 - Math.exp(-3.5 * dt);
      curSky = [
        lerp(curSky[0], targetColors.sky[0], colorAlpha),
        lerp(curSky[1], targetColors.sky[1], colorAlpha),
        lerp(curSky[2], targetColors.sky[2], colorAlpha),
      ];
      curParticle = [
        lerp(curParticle[0], targetColors.particle[0], colorAlpha),
        lerp(curParticle[1], targetColors.particle[1], colorAlpha),
        lerp(curParticle[2], targetColors.particle[2], colorAlpha),
      ];

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Thermal Sky Gradient Backdrop
      const skyGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.25,
        20,
        width * 0.5,
        height * 0.55,
        Math.max(width, height) * 0.85,
      );
      const topSky = lerpRgb(curSky, [255, 255, 255], 0.22);
      const deepSky = lerpRgb(curSky, [10, 22, 40], 0.35);
      skyGrad.addColorStop(0, rgbStr(topSky));
      skyGrad.addColorStop(0.55, rgbStr(curSky));
      skyGrad.addColorStop(1, rgbStr(deepSky));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      const { yaw, pitch, dist } = cam;

      // 2. Ambient 3D Drifting Background Thermal Particles
      const driftDir = curTemp <= 4 ? -1 : curTemp >= 35 ? 1 : 0.18;
      const bgParticles: { p: ProjectedPoint; radius: number; alpha: number }[] = [];
      for (let i = 0; i < bgCount; i++) {
        const ang = (i / bgCount) * Math.PI * 2 + elapsed * 0.1;
        const rad = 2.6 + (i % 4) * 0.85;
        const cycle = (((elapsed * 0.14 * driftDir + i / bgCount) % 1) + 1) % 1;
        const yPos = 0.25 + cycle * 2.55;
        const p = project3D(Math.cos(ang) * rad, yPos, Math.sin(ang) * rad, yaw, pitch, dist);
        bgParticles.push({
          p,
          radius: (0.045 + (i % 3) * 0.015) * p.scale,
          alpha: clamp(0.35 + (1 - cycle) * 0.4, 0.2, 0.78),
        });
      }
      bgParticles.sort((a, b) => b.p.depth - a.p.depth);
      for (const bp of bgParticles) {
        ctx.beginPath();
        ctx.arc(bp.p.sx, bp.p.sy, Math.max(2, bp.radius), 0, Math.PI * 2);
        ctx.fillStyle = rgbStr(curParticle, bp.alpha);
        ctx.fill();
      }

      // 3. 3D Wooden Pedestal + Plinth + Contact Shadow
      drawCylinder3D(
        -0.36,
        -0.2,
        1.56,
        1.42,
        yaw,
        pitch,
        dist,
        '#cbd5e1',
        '#e2e8f0',
        'rgba(100, 116, 139, 0.4)',
      );
      drawCylinder3D(
        -0.22,
        0.0,
        1.82,
        1.75,
        yaw,
        pitch,
        dist,
        '#c28b59',
        '#deb083',
        'rgba(146, 94, 46, 0.45)',
      );

      // Soft contact shadow on bench top
      const shadowCenter = project3D(0, 0.006, 0, yaw, pitch, dist);
      const shadowRadX = 1.15 * shadowCenter.scale;
      const shadowRadY = shadowRadX * Math.sin(pitch) * 0.9;
      const shadowGrad = ctx.createRadialGradient(
        shadowCenter.sx,
        shadowCenter.sy,
        shadowRadX * 0.15,
        shadowCenter.sx,
        shadowCenter.sy,
        Math.max(10, shadowRadX),
      );
      shadowGrad.addColorStop(0, 'rgba(15, 23, 42, 0.28)');
      shadowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.save();
      ctx.translate(shadowCenter.sx, shadowCenter.sy);
      ctx.scale(1, Math.max(0.25, shadowRadY / Math.max(1, shadowRadX)));
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(10, shadowRadX), 0, Math.PI * 2);
      ctx.fillStyle = shadowGrad;
      ctx.fill();
      ctx.restore();

      // 4. Station Apparatus + Live Moving Particles
      const stId = curStation.id;

      if (stId === 'mencair') {
        // Heater unit
        drawCylinder3D(0, 0.22, 1.05, 0.95, yaw, pitch, dist, '#334155', '#475569', '#94a3b8');
        const coilGlow = clamp((smoothRatio - 0.15) * 1.4, 0, 1);
        const coilTop = rgbStr(lerpRgb([100, 116, 139], [251, 146, 60], coilGlow));
        drawCylinder3D(0.22, 0.27, 0.76, 0.76, yaw, pitch, dist, '#64748b', coilTop, '#cbd5e1');

        // Melted water pool inside dish
        const waterH = 0.04 + smoothRatio * 0.28;
        drawCylinder3D(
          0.31,
          0.31 + waterH,
          0.66,
          0.68 + smoothRatio * 0.08,
          yaw,
          pitch,
          dist,
          'rgba(56, 189, 248, 0.75)',
          'rgba(125, 211, 252, 0.85)',
          'rgba(2, 132, 199, 0.5)',
          0.85,
        );

        // 4 Shrinking 3D Ice Cubes
        const iceScale = clamp(1.0 - smoothRatio * 0.88, 0.08, 1);
        if (iceScale > 0.1) {
          const bob = Math.sin(elapsed * 2.2) * 0.015 * smoothRatio;
          const cubes = [
            { x: -0.2, y: 0.5, z: 0.1, h: 0.21, r: 0.3 },
            { x: 0.22, y: 0.48, z: -0.06, h: 0.19, r: -0.4 },
            { x: -0.04, y: 0.46, z: -0.22, h: 0.16, r: 0.8 },
            { x: 0.0, y: 0.76, z: 0.02, h: 0.17, r: 0.55 },
          ];
          cubes.forEach((c) => {
            drawIceCube3D(
              c.x * iceScale,
              0.32 + (c.y - 0.32) * iceScale + bob,
              c.z * iceScale,
              c.h * iceScale,
              c.r + elapsed * 0.18 * smoothRatio,
              yaw,
              pitch,
              dist,
            );
          });
        }

        // Glass Dish rim & full translucent wall
        drawCylinder3D(
          0.27,
          1.02,
          0.68,
          0.86,
          yaw,
          pitch,
          dist,
          'rgba(224, 242, 254, 0.26)',
          'rgba(255, 255, 255, 0.12)',
          'rgba(255, 255, 255, 0.85)',
          0.8,
          true,
        );

        // Animated meltwater shimmer & rising heat motes
        for (let i = 0; i < 16; i++) {
          const t = (elapsed * (0.35 + smoothRatio * 0.65) + i / 16) % 1;
          const ang = i * 2.1 + elapsed * 0.5;
          const rad = 0.2 + (i % 4) * 0.14;
          const p = project3D(Math.cos(ang) * rad, 0.45 + t * 0.9, Math.sin(ang) * rad, yaw, pitch, dist);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(2.5, (0.024 + t * 0.01) * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 242, 254, ${0.15 + smoothRatio * 0.65 * (1 - t)})`;
          ctx.fill();
        }
      } else if (stId === 'membeku') {
        // Cryo pad + icy glow ring
        drawCylinder3D(0, 0.22, 1.04, 0.95, yaw, pitch, dist, '#475569', '#64748b', '#94a3b8');
        draw3DRing(0.24, 0.82, yaw, pitch, dist, 32);
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.4 + smoothRatio * 0.55})`;
        ctx.lineWidth = 4;
        ctx.stroke();

        // Liquid water core
        if (smoothRatio < 0.9) {
          drawCylinder3D(
            0.24,
            1.08,
            0.54,
            0.57,
            yaw,
            pitch,
            dist,
            'rgba(14, 165, 233, 0.62)',
            'rgba(56, 189, 248, 0.78)',
            undefined,
            clamp(0.85 * (1 - smoothRatio * 0.7), 0.15, 0.85),
          );
        }

        // Solidifying ice core
        if (smoothRatio > 0.15) {
          const iceH = 0.24 + (0.2 + smoothRatio * 0.68);
          drawCylinder3D(
            0.24,
            iceH,
            0.55,
            0.58,
            yaw,
            pitch,
            dist,
            'rgba(186, 230, 253, 0.82)',
            'rgba(224, 242, 254, 0.94)',
            'rgba(2, 132, 199, 0.45)',
            0.88,
          );
        }

        // 6 Rotating Crystalline Spires growing out of the ice
        if (smoothRatio > 0.3) {
          const spireScale = clamp((smoothRatio - 0.25) * 1.35, 0.05, 1.05);
          for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + elapsed * 0.22;
            const bx = Math.cos(ang) * 0.26;
            const bz = Math.sin(ang) * 0.26;
            const baseP = project3D(bx, 1.04, bz, yaw, pitch, dist);
            const tipP = project3D(bx * 1.15, 1.04 + 0.44 * spireScale, bz * 1.15, yaw, pitch, dist);
            const side1 = project3D(bx - 0.08, 1.04, bz + 0.08, yaw, pitch, dist);
            const side2 = project3D(bx + 0.08, 1.04, bz - 0.08, yaw, pitch, dist);
            ctx.beginPath();
            ctx.moveTo(tipP.sx, tipP.sy);
            ctx.lineTo(side1.sx, side1.sy);
            ctx.lineTo(baseP.sx, baseP.sy);
            ctx.lineTo(side2.sx, side2.sy);
            ctx.closePath();
            ctx.fillStyle = 'rgba(224, 247, 255, 0.88)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        // Glass Beaker wall
        drawCylinder3D(
          0.24,
          1.48,
          0.6,
          0.64,
          yaw,
          pitch,
          dist,
          'rgba(224, 242, 254, 0.24)',
          'rgba(255, 255, 255, 0.1)',
          'rgba(255, 255, 255, 0.88)',
          0.78,
          true,
        );

        // Moving cold crystallization particles inside/around beaker
        for (let i = 0; i < 18; i++) {
          const t = (elapsed * (0.28 + smoothRatio * 0.5) + i / 18) % 1;
          const ang = elapsed * 0.65 + i * 1.4;
          const r = 0.25 + (i % 4) * 0.18;
          const y = lerp(1.55, 0.35, t);
          const p = project3D(Math.cos(ang) * r, y, Math.sin(ang) * r, yaw, pitch, dist);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(2.5, 0.028 * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(224, 247, 255, ${0.35 + smoothRatio * 0.55})`;
          ctx.fill();
        }
      } else if (stId === 'menguap') {
        // Heater unit
        drawCylinder3D(0, 0.22, 1.05, 0.95, yaw, pitch, dist, '#334155', '#475569', '#94a3b8');
        const coilGlow = clamp(smoothRatio * 1.35, 0, 1);
        const coilTop = rgbStr(lerpRgb([100, 116, 139], [249, 115, 22], coilGlow));
        drawCylinder3D(0.22, 0.27, 0.76, 0.76, yaw, pitch, dist, '#64748b', coilTop, '#cbd5e1');

        // Liquid water level lowers as it boils
        const waterLevel = 1.0 - smoothRatio * 0.42;
        const waterTopY = 0.28 + 0.86 * waterLevel;
        drawCylinder3D(
          0.28,
          waterTopY,
          0.55,
          0.56,
          yaw,
          pitch,
          dist,
          'rgba(14, 165, 233, 0.72)',
          'rgba(56, 189, 248, 0.84)',
          undefined,
          0.85,
        );

        // 34 Animated Rising Bubbles inside water
        const bubbleIntensity = clamp((smoothRatio - 0.15) * 1.2, 0, 1);
        if (bubbleIntensity > 0.04) {
          for (let i = 0; i < 34; i++) {
            const speed = 0.45 + ((i * 13) % 100) / 110;
            const t = (elapsed * speed * (0.4 + bubbleIntensity * 1.3) + i / 34) % 1;
            const y = lerp(0.32, waterTopY - 0.04, t);
            const ang = (i * 2.399) % (Math.PI * 2);
            const r = 0.1 + ((i * 19) % 100) / 260;
            const wobble = Math.sin(elapsed * 4 + i) * 0.03;
            const p = project3D(Math.cos(ang) * r + wobble, y, Math.sin(ang) * r, yaw, pitch, dist);
            const br = Math.max(2.2, (0.024 + t * 0.014) * bubbleIntensity * p.scale);
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, br, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Glass Beaker wall
        drawCylinder3D(
          0.27,
          1.51,
          0.6,
          0.62,
          yaw,
          pitch,
          dist,
          'rgba(240, 249, 255, 0.24)',
          'rgba(255, 255, 255, 0.1)',
          'rgba(255, 255, 255, 0.88)',
          0.78,
          true,
        );

        // 26 Billowing Steam Puffs rising above beaker
        const steamIntensity = clamp((smoothRatio - 0.1) * 1.15, 0, 1);
        if (steamIntensity > 0.04) {
          for (let i = 0; i < 26; i++) {
            const speed = 0.35 + (i % 5) * 0.09;
            const t = (elapsed * speed * (0.45 + steamIntensity * 0.85) + i / 26) % 1;
            const y = lerp(1.25, 2.55, t);
            const ang = i * 1.7 + elapsed * 0.4;
            const r = (0.06 + (i % 6) * 0.06) * (1 + t * 1.7);
            const p = project3D(Math.cos(ang) * r, y, Math.sin(ang) * r, yaw, pitch, dist);
            const sr = Math.max(6, (0.1 + t * 0.16) * (0.35 + steamIntensity * 0.75) * p.scale);
            const alpha = steamIntensity * (1 - t * 0.75) * 0.48;
            const puffGrad = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, sr);
            puffGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
            puffGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = puffGrad;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, sr, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (stId === 'mengembun') {
        // Coaster base
        drawCylinder3D(0, 0.1, 0.88, 0.84, yaw, pitch, dist, '#64748b', '#94a3b8', '#cbd5e1');

        // Cold water + bobbing ice inside pitcher
        drawCylinder3D(
          0.12,
          1.16,
          0.59,
          0.54,
          yaw,
          pitch,
          dist,
          'rgba(56, 189, 248, 0.62)',
          'rgba(125, 211, 252, 0.78)',
          undefined,
          0.8,
        );
        if (smoothRatio > 0.25) {
          drawIceCube3D(-0.14, 1.08 + Math.sin(elapsed * 2) * 0.025, 0.08, 0.12, 0.5, yaw, pitch, dist);
          drawIceCube3D(0.16, 1.1 + Math.cos(elapsed * 2.2) * 0.025, -0.1, 0.11, 0.9, yaw, pitch, dist);
        }

        // Chilled glass pitcher
        drawCylinder3D(
          0.1,
          1.58,
          0.64,
          0.58,
          yaw,
          pitch,
          dist,
          'rgba(224, 247, 255, 0.24)',
          'rgba(255, 255, 255, 0.12)',
          'rgba(255, 255, 255, 0.88)',
          0.78,
          true,
        );

        // Pitcher handle arc
        ctx.beginPath();
        for (let i = 0; i <= 14; i++) {
          const a = -Math.PI / 2 + (i / 14) * Math.PI;
          const hx = -0.61 - Math.cos(a) * 0.28;
          const hy = 0.88 + Math.sin(a) * 0.34;
          const p = project3D(hx, hy, 0, yaw, pitch, dist);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = 'rgba(224, 247, 255, 0.78)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.stroke();

        // 60 Animated Condensation Droplets sliding on outer wall
        for (let i = 0; i < 60; i++) {
          const threshold = (i % 10) / 12;
          const vis = clamp((smoothRatio - threshold * 0.6) * 1.6, 0, 1);
          if (vis <= 0.05) continue;
          const ang = (i * 2.39996) % (Math.PI * 2);
          const baseY = 0.3 + ((i * 17) % 100) / 92;
          const slide = (elapsed * (0.04 + ((i * 11) % 10) * 0.01) * smoothRatio) % 0.35;
          const y = Math.max(0.22, baseY - slide);
          const r = lerp(0.64, 0.59, (y - 0.15) / 1.48);
          const p = project3D(Math.cos(ang) * r, y, Math.sin(ang) * r, yaw, pitch, dist);
          const dr = Math.max(2, 0.028 * vis * p.scale);
          ctx.beginPath();
          ctx.ellipse(p.sx, p.sy, dr * 0.85, dr * 1.18, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(219, 234, 254, 0.92)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        // 28 Surrounding Humid Vapor Motes drifting inward
        for (let i = 0; i < 28; i++) {
          const ang = (i / 28) * Math.PI * 2 + elapsed * 0.38;
          const pull = lerp(1.2, 0.7, ((elapsed * 0.25 + i * 0.13) % 1) * (0.3 + smoothRatio * 0.7));
          const y = 0.4 + ((i * 19) % 100) / 90 + Math.sin(elapsed * 1.8 + i) * 0.08;
          const p = project3D(Math.cos(ang) * pull, y, Math.sin(ang) * pull, yaw, pitch, dist);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(2.2, 0.026 * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
          ctx.fill();
        }
      } else if (stId === 'menyublim') {
        // Brass & ceramic platform
        drawCylinder3D(0, 0.16, 1.02, 0.95, yaw, pitch, dist, '#b45309', '#d97706', '#fbbf24');
        drawCylinder3D(0.16, 0.24, 0.62, 0.68, yaw, pitch, dist, '#cbd5e1', '#f8fafc', '#94a3b8');

        // Shrinking camphor tablets
        const camScale = clamp(1.05 - smoothRatio * 0.78, 0.22, 1.05);
        [
          { x: -0.22, y: 0.28, z: 0.12 },
          { x: 0.22, y: 0.28, z: -0.05 },
          { x: -0.02, y: 0.38, z: -0.14 },
        ].forEach((tab) => {
          drawCylinder3D(
            tab.y - 0.04 * camScale,
            tab.y + 0.06 * camScale,
            0.22 * camScale,
            0.2 * camScale,
            yaw,
            pitch,
            dist,
            '#e9d5ff',
            '#faf5ff',
            '#c4b5fd',
          );
        });

        // 30 Swirling Lavender Aromatic Vapor Puffs inside bell jar
        for (let i = 0; i < 30; i++) {
          const t = (elapsed * (0.24 + smoothRatio * 0.55) + i / 30) % 1;
          const ang = elapsed * (0.65 + smoothRatio * 0.9) + i * 1.4;
          const r = 0.14 + Math.sin(t * Math.PI) * 0.42;
          const y = lerp(0.36, 1.72, t);
          const p = project3D(Math.cos(ang) * r, y, Math.sin(ang) * r, yaw, pitch, dist);
          const sr = Math.max(5, (0.08 + t * 0.1) * (0.4 + smoothRatio * 0.7) * p.scale);
          const alpha = (0.18 + smoothRatio * 0.52) * (1 - t * 0.55);
          const vg = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, sr);
          vg.addColorStop(0, `rgba(196, 181, 253, ${alpha})`);
          vg.addColorStop(1, 'rgba(196, 181, 253, 0)');
          ctx.fillStyle = vg;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Glass bell jar wall + dome + knob
        drawCylinder3D(
          0.18,
          1.22,
          0.84,
          0.84,
          yaw,
          pitch,
          dist,
          'rgba(243, 232, 255, 0.22)',
          'rgba(255, 255, 255, 0.08)',
          'rgba(255, 255, 255, 0.86)',
          0.75,
          true,
        );
        const domeRim = project3D(0, 1.22, 0, yaw, pitch, dist);
        const domeTop = project3D(0, 2.06, 0, yaw, pitch, dist);
        const domeRadX = 0.84 * domeRim.scale;
        ctx.beginPath();
        ctx.ellipse(
          domeRim.sx,
          domeRim.sy,
          domeRadX,
          Math.max(12, domeRim.sy - domeTop.sy),
          0,
          Math.PI,
          0,
        );
        ctx.fillStyle = 'rgba(243, 232, 255, 0.18)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const knobP = project3D(0, 2.1, 0, yaw, pitch, dist);
        ctx.beginPath();
        ctx.arc(knobP.sx, knobP.sy, Math.max(6, 0.1 * knobP.scale), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(243, 232, 255, 0.65)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.stroke();
      } else if (stId === 'mengkristal') {
        // Base pedestal
        drawCylinder3D(0, 0.18, 0.96, 0.88, yaw, pitch, dist, '#334155', '#475569', '#94a3b8');

        // 26 Floating Gas Particles inside chamber
        const gasAlpha = clamp(0.82 - smoothRatio * 0.48, 0.2, 0.82);
        for (let i = 0; i < 26; i++) {
          const ang = elapsed * 0.75 + i * 1.1;
          const r = 0.18 + ((i * 13) % 100) / 240;
          const y = lerp(0.32, 1.55, (elapsed * 0.26 + i / 26) % 1);
          const p = project3D(Math.cos(ang) * r, y, Math.sin(ang) * r, yaw, pitch, dist);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(2.5, (0.03 * (1 - smoothRatio * 0.4)) * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${gasAlpha})`;
          ctx.fill();
        }

        // 32 Growing Frost Crystal Needles hanging from top cryo plate
        for (let i = 0; i < 32; i++) {
          const threshold = (i % 8) / 11;
          const growth = clamp((smoothRatio - threshold * 0.55) * 1.5, 0.02, 1);
          if (growth <= 0.06) continue;
          const ring = i < 10 ? 0.2 : i < 22 ? 0.4 : 0.54;
          const ang = (i * 2.39996) % (Math.PI * 2);
          const cx = Math.cos(ang) * ring;
          const cz = Math.sin(ang) * ring;
          const len = (0.22 + ((i * 7) % 10) * 0.032) * growth;
          const topP = project3D(cx, 1.72, cz, yaw, pitch, dist);
          const tipP = project3D(cx * 0.95, 1.72 - len, cz * 0.95, yaw, pitch, dist);
          const lP = project3D(cx - 0.04 * growth, 1.72, cz + 0.04 * growth, yaw, pitch, dist);
          const rP = project3D(cx + 0.04 * growth, 1.72, cz - 0.04 * growth, yaw, pitch, dist);
          ctx.beginPath();
          ctx.moveTo(lP.sx, lP.sy);
          ctx.lineTo(tipP.sx, tipP.sy);
          ctx.lineTo(rP.sx, rP.sy);
          ctx.lineTo(topP.sx, topP.sy);
          ctx.closePath();
          ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(2, 132, 199, 0.55)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Glass chamber cylinder
        drawCylinder3D(
          0.18,
          1.74,
          0.72,
          0.72,
          yaw,
          pitch,
          dist,
          'rgba(232, 243, 255, 0.24)',
          'rgba(255, 255, 255, 0.08)',
          'rgba(255, 255, 255, 0.88)',
          0.78,
          true,
        );

        // Cold top cryo-collector plate
        const capColor = rgbStr(lerpRgb([100, 116, 139], [56, 189, 248], smoothRatio * 0.72));
        drawCylinder3D(1.73, 1.91, 0.82, 0.82, yaw, pitch, dist, '#475569', capColor, '#bae6fd');
      }

      updateHotspots(yaw, pitch, dist);
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-label={`Simulasi interaktif ${station.title}`}
        className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />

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
