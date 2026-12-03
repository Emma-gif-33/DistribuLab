import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Play } from 'lucide-react';
import { createAreaFigure3D } from './areaProps3D';

function makeLabelSprite(text, bgColor, textColor = '#ffffff') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Pill background
  const r = 20;
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.moveTo(r, 12);
  ctx.lineTo(canvas.width - r, 12);
  ctx.quadraticCurveTo(canvas.width - 12, 12, canvas.width - 12, 12 + r);
  ctx.lineTo(canvas.width - 12, canvas.height - 12 - r);
  ctx.quadraticCurveTo(canvas.width - 12, canvas.height - 12, canvas.width - r, canvas.height - 12);
  ctx.lineTo(r, canvas.height - 12);
  ctx.quadraticCurveTo(12, canvas.height - 12, 12, canvas.height - 12 - r);
  ctx.lineTo(12, 12 + r);
  ctx.quadraticCurveTo(12, 12, r, 12);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = 'bold 38px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.72, 0.27, 1);
  return sprite;
}

function getOuterEdges(r, c, rows, cols, cellCenterX, cellCenterZ, halfCell) {
  // Devuelve todos los bordes exteriores de una celda perimetral (1 en lados, 2 en esquinas)
  const edges = [];
  if (r === 0) {
    edges.push({ side: 'N', x: cellCenterX, z: cellCenterZ - halfCell, rotY: 0 });
  }
  if (r === rows - 1) {
    edges.push({ side: 'S', x: cellCenterX, z: cellCenterZ + halfCell, rotY: Math.PI });
  }
  if (c === 0) {
    edges.push({ side: 'W', x: cellCenterX - halfCell, z: cellCenterZ, rotY: Math.PI / 2 });
  }
  if (c === cols - 1) {
    edges.push({ side: 'E', x: cellCenterX + halfCell, z: cellCenterZ, rotY: -Math.PI / 2 });
  }
  return edges;
}

function createDoorwayGroup(colorHex, labelText, hasTransomWindow = false) {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.35,
    metalness: 0.15,
  });

  const postGeo = new THREE.BoxGeometry(0.08, 0.44, 0.08);
  const leftPost = new THREE.Mesh(postGeo, frameMat);
  leftPost.position.set(-0.22, 0.22, 0);
  const rightPost = new THREE.Mesh(postGeo, frameMat);
  rightPost.position.set(0.22, 0.22, 0);

  const lintelGeo = new THREE.BoxGeometry(0.52, 0.08, 0.1);
  const lintel = new THREE.Mesh(lintelGeo, frameMat);
  lintel.position.set(0, 0.46, 0);

  const matGeo = new THREE.BoxGeometry(0.42, 0.02, 0.22);
  const matMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.45,
  });
  const threshold = new THREE.Mesh(matGeo, matMat);
  threshold.position.set(0, 0.015, 0.06);

  const sign = makeLabelSprite(labelText, colorHex, '#ffffff');
  sign.scale.set(0.68, 0.25, 1);
  sign.position.set(0, hasTransomWindow ? 0.80 : 0.68, 0);

  group.add(leftPost, rightPost, lintel, threshold, sign);

  if (hasTransomWindow) {
    // Tragaluz azul integrado sobre el dintel cuando la puerta está en una celda con ventana
    const transom = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.11, 0.04),
      new THREE.MeshStandardMaterial({
        color: '#7dd3fc',
        transparent: true,
        opacity: 0.65,
        roughness: 0.1,
      })
    );
    transom.position.set(0, 0.56, 0);
    group.add(transom);
  }

  return group;
}

function createWindowGroup() {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({
    color: '#0369a1',
    roughness: 0.4,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    transparent: true,
    opacity: 0.58,
    roughness: 0.1,
    metalness: 0.1,
  });

  const sill = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.06), frameMat);
  sill.position.set(0, 0.05, 0);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.06), frameMat);
  topBar.position.set(0, 0.34, 0);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.25, 0.03), glassMat);
  glass.position.set(0, 0.195, 0);

  group.add(sill, topBar, glass);
  return group;
}

export default function FloorPlan3D({
  scenario,
  individual,
  detail3d = 'cubes',
  replayTrigger = 0,
}) {
  const mountRef = useRef(null);
  const resetCamRef = useRef(null);
  const replayRef = useRef(null);
  const [stageLabel, setStageLabel] = useState('Etapa 1: Plano base y accesos');

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !scenario || !individual) return undefined;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f1f5f9');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const maxDim = Math.max(scenario.rows, scenario.cols);
    const defaultCamPos = new THREE.Vector3(maxDim * 1.12, maxDim * 1.18, maxDim * 1.28);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.5;
    controls.maxDistance = maxDim * 3.4;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.target.set(0, 0.15, 0);
    controls.update();

    resetCamRef.current = () => {
      camera.position.copy(defaultCamPos);
      controls.target.set(0, 0.15, 0);
      controls.update();
    };

    // Iluminación limpia de estudio
    const ambient = new THREE.AmbientLight('#ffffff', 0.85);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight('#ffffff', 0.95);
    dirLight.position.set(5, 9, 6);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight('#bae6fd', 0.35);
    fillLight.position.set(-5, 4, -5);
    scene.add(fillLight);

    // Métricas de la cuadrícula
    const cellSize = 1.0;
    const gap = 0.08;
    const step = cellSize + gap;
    const rows = scenario.rows;
    const cols = scenario.cols;

    const areaMap = {};
    scenario.areas.forEach((a) => {
      areaMap[a.id] = a;
    });

    // === ETAPA 1: Plano base, celdas, ventanas y accesos ===
    const baseGroup = new THREE.Group();
    const slabW = cols * step + 0.32;
    const slabD = rows * step + 0.32;
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(slabW, 0.16, slabD),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.75 })
    );
    slab.position.set(0, -0.09, 0);
    slab.receiveShadow = true;
    baseGroup.add(slab);

    const cellCenters = [];
    for (let idx = 0; idx < rows * cols; idx += 1) {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const cx = (c - (cols - 1) / 2) * step;
      const cz = (r - (rows - 1) / 2) * step;
      cellCenters.push({ r, c, cx, cz });

      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(cellSize, 0.025, cellSize),
        new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85 })
      );
      tile.position.set(cx, 0.002, cz);
      tile.receiveShadow = true;
      baseGroup.add(tile);

      const tileEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(cellSize, 0.026, cellSize)),
        new THREE.LineBasicMaterial({ color: '#94a3b8' })
      );
      tileEdges.position.copy(tile.position);
      baseGroup.add(tileEdges);
    }

    // Par de accesos primero para evitar traslapes con ventanas en el mismo borde
    const windowSet = new Set(scenario.window_cells || []);
    const occupiedDoorEdges = new Set();
    const [entCell, exitCell] = individual.access_pair;

    const placeDoor = (cellIdx, colorHex, labelText) => {
      if (!cellCenters[cellIdx]) return;
      const { r, c, cx, cz } = cellCenters[cellIdx];
      const edges = getOuterEdges(r, c, rows, cols, cx, cz, cellSize * 0.52);
      if (edges.length === 0) return;
      const chosenEdge = edges[0];
      occupiedDoorEdges.add(`${cellIdx}:${chosenEdge.side}`);
      const needsIntegratedTransom = windowSet.has(cellIdx) && edges.length === 1;
      const door = createDoorwayGroup(colorHex, labelText, needsIntegratedTransom);
      door.position.set(chosenEdge.x, 0, chosenEdge.z);
      door.rotation.y = chosenEdge.rotY;
      baseGroup.add(door);
    };

    placeDoor(entCell, '#16a34a', 'ENTRADA');
    placeDoor(exitCell, '#dc2626', 'SALIDA');

    // Ventanas perimetrales (en esquinas con puerta usa el borde libre perpendicular; en borde único ya lleva tragaluz)
    (scenario.window_cells || []).forEach((cellIdx) => {
      const { r, c, cx, cz } = cellCenters[cellIdx];
      const edges = getOuterEdges(r, c, rows, cols, cx, cz, cellSize * 0.5);
      const freeEdge = edges.find((e) => !occupiedDoorEdges.has(`${cellIdx}:${e.side}`));
      if (!freeEdge) return;
      const win = createWindowGroup();
      win.position.set(freeEdge.x, 0, freeEdge.z);
      win.rotation.y = freeEdge.rotY;
      baseGroup.add(win);
    });

    scene.add(baseGroup);

    // === ETAPA 2: Áreas a organizar (Cubitos o Figuritas 3D) y losetas de pasillo ===
    const blocksGroup = new THREE.Group();
    const animatedBlocks = [];

    individual.grid_flat.forEach((areaId, idx) => {
      const { cx, cz } = cellCenters[idx];
      const isCorridor = areaId < 0;
      const itemGroup = new THREE.Group();

      if (isCorridor) {
        const corrMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.84, 0.06, 0.84),
          new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.7 })
        );
        corrMesh.position.set(0, 0.04, 0);
        corrMesh.receiveShadow = true;
        itemGroup.add(corrMesh);

        const label = makeLabelSprite('VACÍO', '#475569', '#ffffff');
        label.scale.set(0.62, 0.22, 1);
        label.position.set(0, 0.24, 0);
        itemGroup.add(label);
      } else {
        const area = areaMap[areaId];
        if (detail3d === 'props') {
          const figGroup = createAreaFigure3D(area);
          const label = makeLabelSprite(area.code, area.color, '#ffffff');
          label.position.set(0, 0.72, 0);
          itemGroup.add(figGroup, label);
        } else {
          const cubeH = 0.54;
          const cubeGeo = new THREE.BoxGeometry(0.76, cubeH, 0.76);
          const cubeMat = new THREE.MeshStandardMaterial({
            color: area.color,
            roughness: 0.35,
            metalness: 0.08,
          });
          const cube = new THREE.Mesh(cubeGeo, cubeMat);
          cube.position.set(0, cubeH / 2 + 0.015, 0);
          cube.castShadow = true;
          cube.receiveShadow = true;

          const edges = new THREE.LineSegments(
            new THREE.EdgesGeometry(cubeGeo),
            new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 })
          );
          edges.position.copy(cube.position);

          const label = makeLabelSprite(area.code, area.color, '#ffffff');
          label.position.set(0, cubeH + 0.24, 0);

          itemGroup.add(cube, edges, label);
        }
      }

      itemGroup.position.set(cx, 0, cz);
      itemGroup.scale.set(0.001, 0.001, 0.001);
      itemGroup.visible = false;
      blocksGroup.add(itemGroup);
      animatedBlocks.push({
        group: itemGroup,
        delay: 0.78 + idx * 0.065,
      });
    });

    scene.add(blocksGroup);

    // === Loop de animación por etapas ===
    let startTime = performance.now();
    let animFrameId = 0;
    let lastStage = '';

    replayRef.current = () => {
      startTime = performance.now();
      baseGroup.scale.set(0.01, 0.01, 0.01);
      animatedBlocks.forEach((b) => {
        b.group.visible = false;
        b.group.scale.set(0.001, 0.001, 0.001);
      });
    };

    const easeOutBack = (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    const animate = (now) => {
      animFrameId = requestAnimationFrame(animate);
      const elapsed = (now - startTime) / 1000;

      // Etapa 1: 0.0s -> 0.65s
      const tBase = Math.min(1, elapsed / 0.65);
      const sBase = Math.max(0.01, 1 - Math.pow(1 - tBase, 3));
      baseGroup.scale.set(sBase, sBase, sBase);

      // Etapa 2: 0.78s en adelante
      let placedCount = 0;
      animatedBlocks.forEach((item) => {
        if (elapsed >= item.delay) {
          item.group.visible = true;
          const localT = Math.min(1, (elapsed - item.delay) / 0.36);
          const s = Math.max(0.01, easeOutBack(localT));
          item.group.scale.set(s, s, s);
          item.group.position.y = (1 - localT) * 0.45;
          if (localT >= 1) placedCount += 1;
        }
      });

      const stageText =
        elapsed < 0.78
          ? 'Etapa 1: Plano base, ventanas y accesos'
          : placedCount < animatedBlocks.length
          ? detail3d === 'props'
            ? 'Etapa 2: Colocando figuritas 3D...'
            : 'Etapa 2: Colocando cubitos de áreas...'
          : `Completo (${scenario.num_areas} áreas + ${scenario.num_corridors} pasillos)`;

      if (stageText !== lastStage) {
        lastStage = stageText;
        setStageLabel(stageText);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animFrameId = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => {
              if (m.map) m.map.dispose();
              m.dispose();
            });
          } else {
            if (obj.material.map) obj.material.map.dispose();
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [scenario, individual, detail3d]);

  useEffect(() => {
    if (replayTrigger > 0 && replayRef.current) {
      replayRef.current();
    }
  }, [replayTrigger]);

  return (
    <div className="viewer-3d-shell">
      <div className="viewer-3d-toolbar">
        <span className="stage-pill">{stageLabel}</span>
        <div className="viewer-3d-btns">
          <button
            type="button"
            className="mini-3d-btn"
            title="Reproducir secuencia (Plano → Cubitos)"
            onClick={() => replayRef.current && replayRef.current()}
          >
            <Play size={12} /> Etapas
          </button>
          <button
            type="button"
            className="mini-3d-btn"
            title="Restaurar cámara isométrica"
            onClick={() => resetCamRef.current && resetCamRef.current()}
          >
            <RotateCcw size={12} /> Vista
          </button>
        </div>
      </div>

      <div ref={mountRef} className="viewer-3d-canvas" />

      <div className="viewer-3d-legend">
        <span><i style={{ background: '#38bdf8' }} /> Ventana</span>
        <span><i style={{ background: '#16a34a' }} /> Entrada</span>
        <span><i style={{ background: '#dc2626' }} /> Salida Emerg.</span>
        <span><i style={{ background: '#94a3b8' }} /> Vacío (pasillo)</span>
      </div>
    </div>
  );
}
