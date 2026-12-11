import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { AlertTriangle, Box, ChevronDown, ChevronUp, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export type ContainerTypeId = '20dry' | '40dry' | '40hc' | '45hc';

export interface ContainerSpec {
  id: ContainerTypeId;
  name: string;
  shortName: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  doorWidthM: number;
  doorHeightM: number;
  maxCbm: number;
  usableCbm: number;
  maxKg: number;
}

export const CONTAINER_SPECS: Record<ContainerTypeId, ContainerSpec> = {
  '20dry': {
    id: '20dry',
    name: "20' Dry Standard",
    shortName: "20' DC",
    lengthM: 5.9,
    widthM: 2.35,
    heightM: 2.39,
    doorWidthM: 2.34,
    doorHeightM: 2.28,
    maxCbm: 33.2,
    usableCbm: 28,
    maxKg: 28200,
  },
  '40dry': {
    id: '40dry',
    name: "40' Dry Standard",
    shortName: "40' DC",
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.39,
    doorWidthM: 2.34,
    doorHeightM: 2.28,
    maxCbm: 67.7,
    usableCbm: 58,
    maxKg: 26600,
  },
  '40hc': {
    id: '40hc',
    name: "40' High Cube (40HC)",
    shortName: "40' HC",
    lengthM: 12.03,
    widthM: 2.35,
    heightM: 2.69,
    doorWidthM: 2.34,
    doorHeightM: 2.58,
    maxCbm: 76.3,
    usableCbm: 68,
    maxKg: 26500,
  },
  '45hc': {
    id: '45hc',
    name: "45' High Cube (45HC)",
    shortName: "45' HC",
    lengthM: 13.56,
    widthM: 2.35,
    heightM: 2.69,
    doorWidthM: 2.34,
    doorHeightM: 2.58,
    maxCbm: 86.0,
    usableCbm: 76,
    maxKg: 27860,
  },
};

export interface CargoPackInput {
  id: string;
  label: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  qty: number;
  color: string;
  stackable?: boolean;
  allowRotate?: boolean;
}

interface CbmContainer3DProps {
  containerType: ContainerTypeId;
  onSelectContainer: (id: ContainerTypeId) => void;
  cargoItems: CargoPackInput[];
  totalCbm: number;
  totalKg: number;
}

interface PackedPlacement {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  color: string;
}

type CameraPresetId = 'iso' | 'top' | 'doors' | 'side';

const MAX_RENDERED_BOXES = 360;
const GRID_CELL = 0.04; // 4 cm grid precision for zero-float physical gravity packing

/**
 * Physically-grounded 3D bin packing using a 2D heightmap support grid.
 * Guarantees every box rests flush on the container floor (y = 0) or squarely
 * on top of solid boxes directly beneath it (>= 88% flat support, zero floating).
 * Overflow or oversized items that do not fit inside the ISO container are excluded
 * from 3D placement and reported cleanly.
 */
function packCargoPhysical3D(
  items: CargoPackInput[],
  spec: ContainerSpec
): {
  placements: PackedPlacement[];
  packedCount: number;
  overflowCount: number;
  oversizeCount: number;
  packedCbm: number;
  totalCount: number;
} {
  const nx = Math.max(1, Math.floor(spec.lengthM / GRID_CELL));
  const nz = Math.max(1, Math.floor(spec.widthM / GRID_CELL));
  const heightmap = new Float32Array(nx * nz); // all 0 = floor deck
  const nonStackableMask = new Uint8Array(nx * nz); // 1 = top surface locked (non-stackable)
  const maxHeight = spec.heightM - 0.025;

  const units: Array<{
    l: number;
    w: number;
    h: number;
    color: string;
    area: number;
    oversized: boolean;
    stackable: boolean;
    allowRotate: boolean;
  }> = [];
  let totalCount = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.qty || 0));
    if (qty === 0) continue;
    totalCount += qty;
    const l = Math.max(0.08, item.lengthM || 0.4);
    const w = Math.max(0.08, item.widthM || 0.4);
    const h = Math.max(0.08, item.heightM || 0.4);
    const stackable = item.stackable !== false;
    const allowRotate = item.allowRotate !== false;
    const fitsNormal = l <= spec.lengthM && w <= spec.widthM;
    const fitsRotated = allowRotate && w <= spec.lengthM && l <= spec.widthM;
    const oversized = h > maxHeight || (!fitsNormal && !fitsRotated);
    const area = l * w;
    for (let i = 0; i < qty; i++) {
      if (units.length < MAX_RENDERED_BOXES) {
        units.push({ l, w, h, color: item.color, area, oversized, stackable, allowRotate });
      }
    }
  }

  // Sort stackable base / largest footprint items first so non-stackables don't prematurely lock floor unnecessarily
  units.sort((a, b) => Number(b.stackable) - Number(a.stackable) || b.area - a.area || b.h - a.h);

  const placements: PackedPlacement[] = [];
  let packedVisual = 0;
  let overflowVisual = 0;
  let oversizeVisual = 0;
  let packedCbm = 0;

  for (const unit of units) {
    if (unit.oversized) {
      oversizeVisual += 1;
      overflowVisual += 1;
      continue;
    }

    const orientations: Array<[number, number]> = [[unit.l, unit.w]];
    if (unit.allowRotate && Math.abs(unit.l - unit.w) > 0.02) {
      orientations.push([unit.w, unit.l]);
    }

    let bestScore = Infinity;
    let bestCandidate: {
      ix: number;
      iz: number;
      baseY: number;
      ol: number;
      ow: number;
      cx: number;
      cz: number;
    } | null = null;

    for (const [ol, ow] of orientations) {
      const cx = Math.max(1, Math.ceil(ol / GRID_CELL));
      const cz = Math.max(1, Math.ceil(ow / GRID_CELL));
      if (cx > nx || cz > nz) continue;

      const totalCells = cx * cz;

      for (let ix = 0; ix <= nx - cx; ix++) {
        for (let iz = 0; iz <= nz - cz; iz++) {
          let maxY = 0;
          let hasBlockedSupport = false;
          for (let dx = 0; dx < cx; dx++) {
            const rowOffset = (ix + dx) * nz + iz;
            for (let dz = 0; dz < cz; dz++) {
              const idx = rowOffset + dz;
              if (nonStackableMask[idx] === 1) {
                hasBlockedSupport = true;
                break;
              }
              const cellH = heightmap[idx];
              if (cellH > maxY) maxY = cellH;
            }
            if (hasBlockedSupport) break;
          }

          if (hasBlockedSupport || maxY + unit.h > maxHeight) continue;

          // Verify flat physical support when stacking above floor (y > 0)
          if (maxY > 0.01) {
            let supportedCells = 0;
            for (let dx = 0; dx < cx; dx++) {
              const rowOffset = (ix + dx) * nz + iz;
              for (let dz = 0; dz < cz; dz++) {
                if (heightmap[rowOffset + dz] >= maxY - 0.018) {
                  supportedCells++;
                }
              }
            }
            if (supportedCells / totalCells < 0.88) continue;
          }

          const score = maxY * 10000 + ix * 10 + iz * 0.1;
          if (score < bestScore) {
            bestScore = score;
            bestCandidate = { ix, iz, baseY: maxY, ol, ow, cx, cz };
            if (maxY === 0 && ix === 0 && iz === 0) break;
          }
        }
        if (bestCandidate && bestCandidate.baseY === 0 && bestScore < 10) break;
      }
    }

    if (!bestCandidate) {
      overflowVisual += 1;
      continue;
    }

    const { ix, iz, baseY, ol, ow, cx, cz } = bestCandidate;
    const topY = baseY + unit.h;

    for (let dx = 0; dx < cx; dx++) {
      const rowOffset = (ix + dx) * nz + iz;
      for (let dz = 0; dz < cz; dz++) {
        const idx = rowOffset + dz;
        heightmap[idx] = topY;
        if (!unit.stackable) {
          nonStackableMask[idx] = 1;
        }
      }
    }

    const actualL = Math.min(ol, spec.lengthM - ix * GRID_CELL);
    const actualW = Math.min(ow, spec.widthM - iz * GRID_CELL);

    const worldX = -spec.lengthM / 2 + ix * GRID_CELL + actualL / 2;
    const worldZ = -spec.widthM / 2 + iz * GRID_CELL + actualW / 2;
    const worldY = baseY + unit.h / 2;

    placements.push({
      x: worldX,
      y: worldY,
      z: worldZ,
      sx: Math.max(0.06, actualL - 0.012),
      sy: Math.max(0.06, unit.h - 0.008),
      sz: Math.max(0.06, actualW - 0.012),
      color: unit.color,
    });

    packedVisual += 1;
    packedCbm += unit.l * unit.w * unit.h;
  }

  const ratioScale = totalCount > MAX_RENDERED_BOXES ? totalCount / MAX_RENDERED_BOXES : 1;

  return {
    placements,
    packedCount: Math.round(packedVisual * ratioScale),
    overflowCount: Math.round(overflowVisual * ratioScale),
    oversizeCount: Math.round(oversizeVisual * ratioScale),
    packedCbm,
    totalCount,
  };
}

function createFloorWoodTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#B8976F';
    ctx.fillRect(0, 0, 512, 512);
    const plankCount = 8;
    const h = 512 / plankCount;
    for (let i = 0; i < plankCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#C2A27A' : '#AF8E66';
      ctx.fillRect(0, i * h, 512, h - 2);
      ctx.fillStyle = 'rgba(65, 42, 22, 0.25)';
      ctx.fillRect(0, i * h + h - 2, 512, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.anisotropy = maxAniso;
  return tex;
}

function createCorrugationTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 128);
    const ribW = 16;
    for (let x = 0; x < 256; x += ribW) {
      ctx.fillStyle = '#D8DDE6';
      ctx.fillRect(x, 0, ribW * 0.45, 128);
      ctx.fillStyle = '#B7C0CE';
      ctx.fillRect(x + ribW * 0.45, 0, ribW * 0.15, 128);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 1);
  tex.anisotropy = maxAniso;
  return tex;
}

function createDecalStencilsTexture(label: string, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 128);
    ctx.fillStyle = '#111111';
    ctx.fillRect(10, 14, 340, 100);
    ctx.fillStyle = '#D4FF3F';
    ctx.fillRect(10, 14, 12, 100);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText('WISESHIPS', 38, 62);
    ctx.fillStyle = '#D4FF3F';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`ISO 6346 · ${label}`, 38, 96);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

const _dummy = new THREE.Object3D();
const _tmpColor = new THREE.Color();
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();

export function CbmContainer3D({
  containerType,
  onSelectContainer,
  cargoItems,
  totalCbm,
  totalKg,
}: CbmContainer3DProps) {
  const { lang, tr } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [xrayMode, setXrayMode] = useState(true);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('iso');
  const [webglLost, setWebglLost] = useState(false);

  const spec = CONTAINER_SPECS[containerType];

  const packResult = useMemo(
    () => packCargoPhysical3D(cargoItems, spec),
    [cargoItems, spec]
  );

  const fillPct = Math.min(100, Math.round((totalCbm / spec.usableCbm) * 100));
  const weightOver = totalKg > spec.maxKg;

  // Suggest next fitting container when cargo overflows current container
  const suggestedUpgrade: ContainerTypeId | null = useMemo(() => {
    if (packResult.overflowCount === 0 && totalCbm <= spec.usableCbm) return null;
    if (containerType === '20dry') return totalCbm <= 58 ? '40dry' : totalCbm <= 68 ? '40hc' : '45hc';
    if (containerType === '40dry') return totalCbm <= 68 ? '40hc' : '45hc';
    if (containerType === '40hc') return '45hc';
    return null;
  }, [packResult.overflowCount, totalCbm, spec.usableCbm, containerType]);

  const sceneSyncRef = useRef<{
    rebuildScene: (
      nextSpec: ContainerSpec,
      nextPlacements: PackedPlacement[],
      nextXray: boolean
    ) => void;
    setCameraView: (preset: CameraPresetId, nextSpec: ContainerSpec) => void;
  } | null>(null);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = mountEl.clientWidth || 720;
    const height = mountEl.clientHeight || 460;

    // Clean light architectural studio matching WiseShips #FAF9F6 / #F4F4EF palette
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#EFEFE9');
    scene.fog = new THREE.Fog('#EFEFE9', 24, 54);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(11.2, 6.2, 11.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    // Pass updateStyle = false so canvas CSS stays 100% responsive and never overflows flex/grid bounds
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglLost(true);
    };
    const handleContextRestored = () => {
      setWebglLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    mountEl.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = roomEnvTexture;
    pmremGenerator.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 4.2;
    controls.maxDistance = 30;
    controls.target.set(0, 1.15, 0);

    // Light studio warm key + cool sky/ground fill
    const hemi = new THREE.HemisphereLight('#FFFFFF', '#D6D4CC', 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFFDF7', 1.85);
    keyLight.position.set(11, 15, 10);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 38;
      const d = 11;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#DCE8F8', 0.65);
    rimLight.position.set(-10, 8, -9);
    scene.add(rimLight);

    // Subtle CAD studio concrete/plaster floor + clean grid
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#EAEAE3',
      roughness: 0.92,
      metalness: 0.02,
    });
    const studioGround = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), floorMat);
    studioGround.rotation.x = -Math.PI / 2;
    studioGround.position.y = -0.055;
    studioGround.receiveShadow = !isSoftwareGl;
    scene.add(studioGround);

    const gridHelper = new THREE.GridHelper(32, 32, '#CFCFC6', '#DFDFD6');
    gridHelper.position.y = -0.048;
    scene.add(gridHelper);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const woodTex = createFloorWoodTexture(maxAniso);
    const corrugateTex = createCorrugationTexture(maxAniso);

    const containerGroup = new THREE.Group();
    const cargoGroup = new THREE.Group();
    scene.add(containerGroup);
    scene.add(cargoGroup);

    const disposableMeshes: Array<{
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    }> = [];
    let activeDecalTex: THREE.CanvasTexture | null = null;

    const clearGroup = (group: THREE.Group) => {
      while (group.children.length > 0) {
        group.remove(group.children[0]);
      }
      while (disposableMeshes.length > 0) {
        const item = disposableMeshes.pop();
        item?.geometry?.dispose();
        if (Array.isArray(item?.material)) {
          item.material.forEach((m) => m.dispose());
        } else {
          item?.material?.dispose();
        }
      }
      if (activeDecalTex) {
        activeDecalTex.dispose();
        activeDecalTex = null;
      }
    };

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let cameraAnimating = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame((now) => {
        renderDirty = false;
        const delta = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (cameraAnimating) {
          const factor = 7;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoalPos.x, factor, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoalPos.y, factor, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoalPos.z, factor, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _camGoalTarget.x, factor, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _camGoalTarget.y, factor, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _camGoalTarget.z, factor, delta);

          if (
            camera.position.distanceTo(_camGoalPos) < 0.025 &&
            controls.target.distanceTo(_camGoalTarget) < 0.025
          ) {
            camera.position.copy(_camGoalPos);
            controls.target.copy(_camGoalTarget);
            cameraAnimating = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      cameraAnimating = false;
    });

    const rebuildScene = (
      nextSpec: ContainerSpec,
      nextPlacements: PackedPlacement[],
      nextXray: boolean
    ) => {
      clearGroup(containerGroup);
      clearGroup(cargoGroup);

      const L = nextSpec.lengthM;
      const W = nextSpec.widthM;
      const H = nextSpec.heightM;
      const postT = 0.085;

      const steelFrameMat = new THREE.MeshStandardMaterial({
        color: '#181B22',
        metalness: 0.78,
        roughness: 0.28,
      });
      const cornerCastMat = new THREE.MeshStandardMaterial({
        color: '#D4FF3F',
        metalness: 0.45,
        roughness: 0.36,
      });
      const floorDeckMat = new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.85,
        metalness: 0.04,
      });
      const rearPanelMat = new THREE.MeshStandardMaterial({
        color: '#222731',
        bumpMap: corrugateTex,
        bumpScale: 0.025,
        metalness: 0.65,
        roughness: 0.44,
      });
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: '#2C3545',
        map: nextXray ? undefined : corrugateTex,
        metalness: 0.45,
        roughness: 0.36,
        transparent: true,
        opacity: nextXray ? 0.1 : 0.92,
        depthWrite: !nextXray,
        side: THREE.DoubleSide,
      });
      const doorPanelMat = new THREE.MeshStandardMaterial({
        color: '#1E232D',
        metalness: 0.68,
        roughness: 0.4,
      });

      // Soft contact shadow grounded under container
      const contactMat = new THREE.MeshBasicMaterial({
        color: '#111111',
        transparent: true,
        opacity: 0.1,
        depthWrite: false,
      });
      const contactGeo = new THREE.PlaneGeometry(L + 0.6, W + 0.6);
      const contactPlane = new THREE.Mesh(contactGeo, contactMat);
      contactPlane.rotation.x = -Math.PI / 2;
      contactPlane.position.set(0, -0.044, 0);
      containerGroup.add(contactPlane);
      disposableMeshes.push({ geometry: contactGeo, material: contactMat });

      // 1. Plywood floor deck (top surface strictly at y = 0)
      const deckH = 0.05;
      const deckGeo = new THREE.BoxGeometry(L + 0.04, deckH, W + 0.04);
      const deckMesh = new THREE.Mesh(deckGeo, floorDeckMat);
      deckMesh.position.set(0, -deckH / 2, 0);
      deckMesh.receiveShadow = !isSoftwareGl;
      containerGroup.add(deckMesh);
      disposableMeshes.push({ geometry: deckGeo, material: floorDeckMat });

      // 2. Longitudinal steel rails (top & bottom)
      const railGeo = new THREE.BoxGeometry(L + postT, postT, postT);
      [
        [0, postT / 2 - 0.025, W / 2 + postT / 2],
        [0, postT / 2 - 0.025, -W / 2 - postT / 2],
        [0, H + postT / 2, W / 2 + postT / 2],
        [0, H + postT / 2, -W / 2 - postT / 2],
      ].forEach(([x, y, z]) => {
        const m = new THREE.Mesh(railGeo, steelFrameMat);
        m.position.set(x, y, z);
        m.castShadow = !isSoftwareGl;
        containerGroup.add(m);
      });
      disposableMeshes.push({ geometry: railGeo, material: steelFrameMat });

      // 3. Transverse header/sill beams
      const crossGeo = new THREE.BoxGeometry(postT, postT, W + postT * 2);
      [
        [-L / 2 - postT / 2, postT / 2 - 0.025, 0],
        [L / 2 + postT / 2, postT / 2 - 0.025, 0],
        [-L / 2 - postT / 2, H + postT / 2, 0],
        [L / 2 + postT / 2, H + postT / 2, 0],
      ].forEach(([x, y, z]) => {
        const m = new THREE.Mesh(crossGeo, steelFrameMat);
        m.position.set(x, y, z);
        containerGroup.add(m);
      });
      disposableMeshes.push({ geometry: crossGeo });

      // 4. Vertical corner posts + lime ISO corner castings
      const postGeo = new THREE.BoxGeometry(postT, H + postT, postT);
      const castGeo = new THREE.BoxGeometry(postT * 1.38, postT * 1.38, postT * 1.38);
      [
        [-L / 2 - postT / 2, W / 2 + postT / 2],
        [-L / 2 - postT / 2, -W / 2 - postT / 2],
        [L / 2 + postT / 2, W / 2 + postT / 2],
        [L / 2 + postT / 2, -W / 2 - postT / 2],
      ].forEach(([x, z]) => {
        const post = new THREE.Mesh(postGeo, steelFrameMat);
        post.position.set(x, H / 2, z);
        post.castShadow = !isSoftwareGl;
        containerGroup.add(post);

        const botCast = new THREE.Mesh(castGeo, cornerCastMat);
        botCast.position.set(x, 0.015, z);
        containerGroup.add(botCast);

        const topCast = new THREE.Mesh(castGeo, cornerCastMat);
        topCast.position.set(x, H + postT / 2, z);
        containerGroup.add(topCast);
      });
      disposableMeshes.push({ geometry: postGeo }, { geometry: castGeo, material: cornerCastMat });

      // 5. Rear corrugated bulkhead
      const rearGeo = new THREE.BoxGeometry(0.04, H, W);
      const rearMesh = new THREE.Mesh(rearGeo, rearPanelMat);
      rearMesh.position.set(-L / 2 - 0.02, H / 2, 0);
      rearMesh.castShadow = !isSoftwareGl;
      rearMesh.receiveShadow = !isSoftwareGl;
      containerGroup.add(rearMesh);
      disposableMeshes.push({ geometry: rearGeo, material: rearPanelMat });

      // 6. Side & roof X-Ray or Solid shell
      const sideGeo = new THREE.BoxGeometry(L, H, 0.025);
      const sideRight = new THREE.Mesh(sideGeo, shellMat);
      sideRight.position.set(0, H / 2, W / 2 + 0.02);
      sideRight.renderOrder = 4;
      containerGroup.add(sideRight);

      const sideLeft = new THREE.Mesh(sideGeo, shellMat);
      sideLeft.position.set(0, H / 2, -W / 2 - 0.02);
      sideLeft.renderOrder = 4;
      containerGroup.add(sideLeft);

      const roofGeo = new THREE.BoxGeometry(L, 0.025, W);
      const roof = new THREE.Mesh(roofGeo, shellMat);
      roof.position.set(0, H + 0.015, 0);
      roof.renderOrder = 4;
      containerGroup.add(roof);
      disposableMeshes.push({ geometry: sideGeo, material: shellMat }, { geometry: roofGeo });

      // 7. WiseShips ISO stencil badge
      activeDecalTex = createDecalStencilsTexture(nextSpec.shortName, maxAniso);
      const decalMat = new THREE.MeshBasicMaterial({
        map: activeDecalTex,
        transparent: true,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      const decalGeo = new THREE.PlaneGeometry(2.3, 0.56);
      const decalMesh = new THREE.Mesh(decalGeo, decalMat);
      decalMesh.position.set(-L / 2 + 1.5, H - 0.42, W / 2 + 0.048);
      decalMesh.renderOrder = 5;
      containerGroup.add(decalMesh);
      disposableMeshes.push({ geometry: decalGeo, material: decalMat });

      // 8. Hinged open rear doors (+X end)
      const doorW = W / 2 - 0.03;
      const doorGeo = new THREE.BoxGeometry(0.05, H - 0.04, doorW);
      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(L / 2 + 0.03, H / 2, -W / 2);
      leftDoorPivot.rotation.y = -Math.PI * 0.65;
      const leftDoor = new THREE.Mesh(doorGeo, doorPanelMat);
      leftDoor.position.set(0, 0, doorW / 2);
      leftDoorPivot.add(leftDoor);
      containerGroup.add(leftDoorPivot);

      const rightDoorPivot = new THREE.Group();
      rightDoorPivot.position.set(L / 2 + 0.03, H / 2, W / 2);
      rightDoorPivot.rotation.y = Math.PI * 0.65;
      const rightDoor = new THREE.Mesh(doorGeo, doorPanelMat);
      rightDoor.position.set(0, 0, -doorW / 2);
      rightDoorPivot.add(rightDoor);
      containerGroup.add(rightDoorPivot);
      disposableMeshes.push({ geometry: doorGeo, material: doorPanelMat });

      // 9. Physically packed cargo boxes & pallets inside the container
      if (nextPlacements.length > 0) {
        const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
        const cargoMat = new THREE.MeshStandardMaterial({
          color: '#FFFFFF',
          roughness: 0.65,
          metalness: 0.06,
        });
        const instMesh = new THREE.InstancedMesh(unitBoxGeo, cargoMat, nextPlacements.length);
        instMesh.castShadow = !isSoftwareGl;
        instMesh.receiveShadow = !isSoftwareGl;
        instMesh.frustumCulled = false;

        nextPlacements.forEach((p, idx) => {
          _dummy.position.set(p.x, p.y, p.z);
          _dummy.scale.set(p.sx, p.sy, p.sz);
          _dummy.rotation.set(0, 0, 0);
          _dummy.updateMatrix();
          instMesh.setMatrixAt(idx, _dummy.matrix);
          _tmpColor.set(p.color);
          instMesh.setColorAt(idx, _tmpColor);
        });
        instMesh.instanceMatrix.needsUpdate = true;
        if (instMesh.instanceColor) instMesh.instanceColor.needsUpdate = true;
        instMesh.computeBoundingSphere();

        cargoGroup.add(instMesh);
        disposableMeshes.push({ geometry: unitBoxGeo, material: cargoMat });

        const edgeLimit = Math.min(180, nextPlacements.length);
        const edgeMat = new THREE.LineBasicMaterial({
          color: '#111111',
          transparent: true,
          opacity: 0.42,
        });
        const edgesGeo = new THREE.EdgesGeometry(unitBoxGeo);
        for (let i = 0; i < edgeLimit; i++) {
          const p = nextPlacements[i];
          const wire = new THREE.LineSegments(edgesGeo, edgeMat);
          wire.position.set(p.x, p.y, p.z);
          wire.scale.set(p.sx, p.sy, p.sz);
          cargoGroup.add(wire);
        }
        disposableMeshes.push({ geometry: edgesGeo, material: edgeMat });
      }

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }
      requestRender();
    };

    const setCameraView = (preset: CameraPresetId, nextSpec: ContainerSpec) => {
      const scaleFactor = nextSpec.lengthM > 8 ? 1.25 : 0.85;
      if (preset === 'top') {
        _camGoalPos.set(0, 14 * scaleFactor, 0.01);
        _camGoalTarget.set(0, 0.6, 0);
      } else if (preset === 'doors') {
        _camGoalPos.set(nextSpec.lengthM / 2 + 6 * scaleFactor, 2.5, 2.8);
        _camGoalTarget.set(0, 1.15, 0);
      } else if (preset === 'side') {
        _camGoalPos.set(0, 2.4, 11.6 * scaleFactor);
        _camGoalTarget.set(0, 1.15, 0);
      } else {
        _camGoalPos.set(9 * scaleFactor, 5.4 * scaleFactor, 9.2 * scaleFactor);
        _camGoalTarget.set(0, 1.1, 0);
      }

      if (isSoftwareGl) {
        camera.position.copy(_camGoalPos);
        controls.target.copy(_camGoalTarget);
        cameraAnimating = false;
      } else {
        cameraAnimating = true;
      }
      requestRender();
    };

    sceneSyncRef.current = { rebuildScene, setCameraView };
    rebuildScene(spec, packResult.placements, xrayMode);

    const resizeObs = new ResizeObserver(() => {
      const w = mountEl.clientWidth || 720;
      const h = mountEl.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    });
    resizeObs.observe(mountEl);

    return () => {
      sceneSyncRef.current = null;
      resizeObs.disconnect();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      controls.dispose();
      clearGroup(containerGroup);
      clearGroup(cargoGroup);
      studioGround.geometry.dispose();
      floorMat.dispose();
      gridHelper.geometry.dispose();
      (gridHelper.material as THREE.Material).dispose();
      woodTex.dispose();
      corrugateTex.dispose();
      roomEnvTexture.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      renderer.dispose();
      if (renderer.domElement.parentNode === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    sceneSyncRef.current?.rebuildScene(spec, packResult.placements, xrayMode);
  }, [spec, packResult.placements, xrayMode]);

  useEffect(() => {
    sceneSyncRef.current?.setCameraView(cameraPreset, spec);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerType]);

  const handlePresetClick = (preset: CameraPresetId) => {
    setCameraPreset(preset);
    sceneSyncRef.current?.setCameraView(preset, spec);
  };

  const handleContainerChange = (id: ContainerTypeId) => {
    onSelectContainer(id);
    sceneSyncRef.current?.setCameraView(cameraPreset, CONTAINER_SPECS[id]);
  };

  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-[#DCDCD4] bg-[#EFEFE9]">
      {/* Encabezado CAD superior */}
      <div className="relative sm:pointer-events-none sm:absolute sm:top-3.5 sm:left-3.5 sm:right-3.5 z-10 p-3 sm:p-0 flex flex-wrap items-start justify-between gap-2 bg-[#E9E9E2]/80 sm:bg-transparent border-b sm:border-b-0 border-[#DCDCD4]">
        <div className="pointer-events-auto rounded-xl border border-[#DCDCD4] bg-white/95 px-3.5 py-2.5 text-[#111111] w-full sm:w-auto">
          <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#111111] text-[#D4FF3F]">
              <Box size={12} aria-hidden="true" />
            </span>
            <span>{tr('Modelo 3D ISO 6346', '3D Model ISO 6346')} · {spec.name}</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[#55554F] tabular-nums">
            <span>
              {tr('Internas:', 'Internal:')}{' '}
              <strong className="text-[#111111]">
                {spec.lengthM.toFixed(2)} × {spec.widthM.toFixed(2)} × {spec.heightM.toFixed(2)} m
              </strong>
            </span>
            <span>
              {tr('Uso:', 'Used:')}{' '}
              <strong className="text-[#111111]">
                {fillPct}% ({totalCbm.toFixed(2)} / {spec.usableCbm} m³)
              </strong>
            </span>
            <span>
              {tr('Estibados:', 'Packed:')}{' '}
              <strong className="text-[#111111]">
                {packResult.packedCount} {tr('bultos', 'pkgs')}
              </strong>
            </span>
          </div>
        </div>

        {(packResult.overflowCount > 0 || weightOver) && (
          <div className="pointer-events-auto rounded-xl border border-[#FCA5A5] bg-white px-3.5 py-2.5 text-[#991B1B] flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold">
              <AlertTriangle size={14} className="text-[#D92D20] shrink-0" aria-hidden="true" />
              <span>
                {packResult.oversizeCount > 0
                  ? `${packResult.oversizeCount} ${tr('bultos superan dimensiones de', 'pkgs exceed dimensions of')} ${spec.shortName}`
                  : packResult.overflowCount > 0
                    ? `${packResult.overflowCount} ${tr('bultos exceden capacidad de', 'pkgs exceed capacity of')} ${spec.shortName}`
                    : `${tr('Excede carga útil máxima', 'Exceeds max payload')} (${spec.maxKg.toLocaleString(lang === 'en' ? 'en-US' : 'es-MX')} kg)`}
              </span>
            </div>
            {suggestedUpgrade && (
              <button
                type="button"
                onClick={() => handleContainerChange(suggestedUpgrade)}
                className="rounded-lg bg-[#111111] px-3 py-1.5 text-[10.5px] font-extrabold text-[#D4FF3F] hover:brightness-110 cursor-pointer border-0 whitespace-nowrap"
              >
                {tr('Cambiar a', 'Switch to')} {CONTAINER_SPECS[suggestedUpgrade].shortName} →
              </button>
            )}
          </div>
        )}
      </div>

      {/* Lienzo WebGL aislado con fallback si el contexto se suspende */}
      <div className="relative w-full min-w-0 h-[340px] sm:h-[460px] lg:h-[520px]">
        {webglLost && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#EFEFE9] p-6 text-center">
            <Box size={32} className="mb-2 text-[#111111]" aria-hidden="true" />
            <strong className="text-sm font-bold text-[#111111]">
              {tr('Vista 3D en espera', '3D View Paused')} · {spec.name}
            </strong>
            <p className="mt-1 text-xs text-[#55554F] max-w-sm">
              {tr(
                'El navegador suspendió temporalmente el contexto gráfico WebGL. Tus cálculos matemáticos de CBM y W/M siguen actualizándose en tiempo real.',
                'The browser temporarily paused the WebGL graphics context. Your CBM and W/M calculations continue updating live.'
              )}
            </p>
          </div>
        )}
        <div
          ref={mountRef}
          className="h-full w-full min-w-0 cursor-grab active:cursor-grabbing"
          aria-label={tr(
            `Modelo 3D interactivo del contenedor ${spec.name} con cubicación física`,
            `Interactive 3D container load model for ${spec.name}`
          )}
        />
      </div>

      {/* Dock inferior colapsable */}
      <div className="relative sm:pointer-events-none sm:absolute sm:bottom-3 sm:left-1/2 sm:w-[min(95%,820px)] sm:-translate-x-1/2 z-10 p-3 sm:p-0 bg-[#E9E9E2]/80 sm:bg-transparent border-t sm:border-t-0 border-[#DCDCD4] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudCollapsed((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-lg border border-[#DCDCD4] bg-white px-3 py-1 text-[10.5px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp size={13} aria-hidden="true" />
              {tr('Mostrar controles 3D', 'Show 3D controls')}
            </>
          ) : (
            <>
              <ChevronDown size={13} aria-hidden="true" />
              {tr('Ocultar controles', 'Hide controls')}
            </>
          )}
        </button>

        {!hudCollapsed && (
          <div className="pointer-events-auto w-full rounded-xl border border-[#DCDCD4] bg-white px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            {/* Selector contenedor */}
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label={tr('Tipo de contenedor 3D', '3D container selector')}>
              {(Object.keys(CONTAINER_SPECS) as ContainerTypeId[]).map((id) => {
                const active = containerType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleContainerChange(id)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold transition cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                        : 'border-[#E5E5E0] bg-[#FAF9F6] text-[#464642] hover:border-[#111111]'
                    }`}
                  >
                    {CONTAINER_SPECS[id].shortName}
                  </button>
                );
              })}
            </div>

            {/* Presets cámara */}
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label={tr('Vistas de cámara 3D', '3D camera views')}>
              {(
                [
                  ['iso', tr('Isométrica', 'Isometric')],
                  ['top', tr('Planta', 'Top')],
                  ['doors', tr('Puertas', 'Doors')],
                  ['side', tr('Lateral', 'Side')],
                ] as Array<[CameraPresetId, string]>
              ).map(([id, label]) => {
                const active = cameraPreset === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handlePresetClick(id)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer border whitespace-nowrap ${
                      active
                        ? 'border-[#111111] bg-[#D4FF3F] text-[#111111]'
                        : 'border-[#E5E5E0] bg-transparent text-[#55554F] hover:text-[#111111]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Rayos X & Reset */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setXrayMode((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5E0] bg-[#FAF9F6] px-2.5 py-1.5 text-[11px] font-bold text-[#111111] hover:border-[#111111] cursor-pointer whitespace-nowrap"
              >
                {xrayMode ? <Eye size={12} aria-hidden="true" /> : <EyeOff size={12} aria-hidden="true" />}
                {xrayMode ? tr('Rayos X', 'X-Ray') : tr('Sólido', 'Solid')}
              </button>
              <button
                type="button"
                onClick={() => handlePresetClick('iso')}
                aria-label={tr('Restablecer vista 3D', 'Reset 3D view')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E0] bg-[#FAF9F6] text-[#111111] hover:border-[#111111] cursor-pointer"
              >
                <RotateCcw size={12} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
