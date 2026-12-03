import * as THREE from 'three';

function box(w, h, d, color, roughness = 0.55, metalness = 0.08, extra = {}) {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra })
  );
}

function cyl(rt, rb, h, segs, color, roughness = 0.45, metalness = 0.15, extra = {}) {
  return new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, segs),
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra })
  );
}

/**
 * Construye una figurita 3D característica para cada código de área
 * sobre una losa base baja con el color asignado al área.
 */
export function createAreaFigure3D(area) {
  const group = new THREE.Group();

  // Base baja con el color identificativo del área
  const basePlate = box(0.84, 0.06, 0.84, area.color, 0.45, 0.05);
  basePlate.position.set(0, 0.03, 0);
  basePlate.receiveShadow = true;
  basePlate.castShadow = true;
  group.add(basePlate);

  const code = area.code;
  const props = new THREE.Group();
  props.position.set(0, 0.06, 0);

  if (code === 'REC') {
    // Mostrador en L + monitor + silla
    const counterMain = box(0.56, 0.24, 0.16, '#f8fafc', 0.35);
    counterMain.position.set(-0.04, 0.12, 0.14);
    const counterSide = box(0.16, 0.24, 0.38, '#e2e8f0', 0.35);
    counterSide.position.set(0.18, 0.12, -0.02);
    const monitor = box(0.16, 0.11, 0.03, '#1e293b', 0.3);
    monitor.position.set(-0.06, 0.30, 0.12);
    const chair = box(0.14, 0.16, 0.14, '#1d4ed8', 0.5);
    chair.position.set(-0.1, 0.08, -0.14);
    props.add(counterMain, counterSide, monitor, chair);
  } else if (code === 'DIR') {
    // Escritorio ejecutivo + sillón + 2 sillas visita + librero
    const desk = box(0.52, 0.20, 0.24, '#78350f', 0.4);
    desk.position.set(0, 0.10, 0.02);
    const execChair = box(0.16, 0.28, 0.14, '#1e293b', 0.45);
    execChair.position.set(0, 0.14, -0.20);
    const guest1 = box(0.12, 0.16, 0.12, '#475569', 0.5);
    guest1.position.set(-0.15, 0.08, 0.24);
    const guest2 = box(0.12, 0.16, 0.12, '#475569', 0.5);
    guest2.position.set(0.15, 0.08, 0.24);
    const shelf = box(0.12, 0.34, 0.42, '#92400e', 0.5);
    shelf.position.set(-0.31, 0.17, -0.08);
    props.add(desk, execChair, guest1, guest2, shelf);
  } else if (code === 'JNT') {
    // Mesa de juntas + 4 sillas + pantalla
    const table = box(0.54, 0.18, 0.28, '#cbd5e1', 0.35);
    table.position.set(-0.04, 0.09, 0);
    [-0.18, 0.10].forEach((x) => {
      const c1 = box(0.11, 0.16, 0.10, '#6d28d9', 0.5);
      c1.position.set(x, 0.08, 0.22);
      const c2 = box(0.11, 0.16, 0.10, '#6d28d9', 0.5);
      c2.position.set(x, 0.08, -0.22);
      props.add(c1, c2);
    });
    const screen = box(0.04, 0.28, 0.38, '#0f172a', 0.25);
    screen.position.set(0.32, 0.20, 0);
    props.add(table, screen);
  } else if (code === 'CUB') {
    // Dos módulos divididos por mampara + escritorios y monitores
    const divider = box(0.68, 0.26, 0.04, '#94a3b8', 0.5);
    divider.position.set(0, 0.13, 0);
    const deskA = box(0.46, 0.16, 0.16, '#f8fafc', 0.4);
    deskA.position.set(0, 0.08, -0.14);
    const monA = box(0.14, 0.10, 0.03, '#0284c7', 0.2, 0.1, { emissive: '#0369a1', emissiveIntensity: 0.3 });
    monA.position.set(-0.08, 0.22, -0.12);
    const deskB = box(0.46, 0.16, 0.16, '#f8fafc', 0.4);
    deskB.position.set(0, 0.08, 0.14);
    const monB = box(0.14, 0.10, 0.03, '#0284c7', 0.2, 0.1, { emissive: '#0369a1', emissiveIntensity: 0.3 });
    monB.position.set(0.08, 0.22, 0.12);
    props.add(divider, deskA, monA, deskB, monB);
  } else if (code === 'CMP') {
    // 2 filas de mesas con 4 monitores brillantes
    [-0.18, 0.18].forEach((z) => {
      const bench = box(0.66, 0.16, 0.18, '#e2e8f0', 0.4);
      bench.position.set(0, 0.08, z);
      props.add(bench);
      [-0.18, 0.18].forEach((x) => {
        const mon = box(0.16, 0.12, 0.03, '#0f172a', 0.25);
        mon.position.set(x, 0.23, z);
        const scr = box(0.13, 0.09, 0.01, '#2dd4bf', 0.2, 0.1, { emissive: '#14b8a6', emissiveIntensity: 0.4 });
        scr.position.set(x, 0.23, z + 0.018);
        props.add(mon, scr);
      });
    });
  } else if (code === 'SRV') {
    // 2 racks verticales oscuros con LEDs verdes/azules
    [-0.18, 0.18].forEach((x) => {
      const rack = box(0.24, 0.46, 0.28, '#1e293b', 0.3, 0.4);
      rack.position.set(x, 0.23, 0);
      props.add(rack);
      [0.12, 0.23, 0.34].forEach((y, idx) => {
        const led = box(0.16, 0.025, 0.02, idx % 2 === 0 ? '#22c55e' : '#38bdf8', 0.2, 0, {
          emissive: idx % 2 === 0 ? '#22c55e' : '#38bdf8',
          emissiveIntensity: 0.75,
        });
        led.position.set(x, y, 0.145);
        props.add(led);
      });
    });
  } else if (code === 'QMC') {
    // Mesa de laboratorio + campana lateral + 3 matraces translúcidos
    const labBench = box(0.58, 0.20, 0.30, '#334155', 0.35);
    labBench.position.set(-0.04, 0.10, 0.06);
    const hood = box(0.20, 0.36, 0.24, '#f8fafc', 0.4);
    hood.position.set(0.24, 0.18, -0.18);
    const flaskColors = ['#38bdf8', '#fbbf24', '#34d399'];
    flaskColors.forEach((fc, idx) => {
      const flask = cyl(0.025, 0.055, 0.13, 12, fc, 0.15, 0.1, { transparent: true, opacity: 0.82 });
      flask.position.set(-0.2 + idx * 0.14, 0.265, 0.06);
      props.add(flask);
    });
    props.add(labBench, hood);
  } else if (code === 'REA') {
    // Estantería + 2 tambos de seguridad
    const rack = box(0.26, 0.38, 0.56, '#64748b', 0.45, 0.35);
    rack.position.set(-0.20, 0.19, 0);
    const drum1 = cyl(0.10, 0.10, 0.28, 16, '#ef4444', 0.35, 0.2);
    drum1.position.set(0.16, 0.14, -0.14);
    const drum2 = cyl(0.10, 0.10, 0.28, 16, '#facc15', 0.35, 0.2);
    drum2.position.set(0.16, 0.14, 0.14);
    props.add(rack, drum1, drum2);
  } else if (code === 'PRO') {
    // Banco de trabajo pesado + máquina/impresora prototipos
    const workbench = box(0.64, 0.20, 0.32, '#475569', 0.5, 0.25);
    workbench.position.set(0, 0.10, 0.04);
    const machineBase = box(0.28, 0.22, 0.24, '#f97316', 0.35, 0.2);
    machineBase.position.set(-0.1, 0.31, 0.04);
    const spindle = cyl(0.05, 0.06, 0.16, 12, '#cbd5e1', 0.25, 0.6);
    spindle.position.set(0.16, 0.28, 0.04);
    props.add(workbench, machineBase, spindle);
  } else if (code === 'ALM') {
    // Pallet + 4 cajas apiladas
    const pallet = box(0.64, 0.05, 0.64, '#d97706', 0.75);
    pallet.position.set(0, 0.025, 0);
    const c1 = box(0.26, 0.22, 0.26, '#c084fc', 0.6);
    c1.position.set(-0.14, 0.16, -0.12);
    const c2 = box(0.24, 0.18, 0.24, '#eab308', 0.65);
    c2.position.set(0.15, 0.14, -0.10);
    const c3 = box(0.26, 0.16, 0.24, '#a855f7', 0.6);
    c3.position.set(-0.08, 0.13, 0.16);
    const c4 = box(0.18, 0.16, 0.18, '#f59e0b', 0.65);
    c4.position.set(-0.14, 0.35, -0.12);
    props.add(pallet, c1, c2, c3, c4);
  } else if (code === 'CAF') {
    // Barra lateral + cafetera + 2 mesitas redondas
    const bar = box(0.18, 0.24, 0.60, '#047857', 0.45);
    bar.position.set(-0.24, 0.12, 0);
    const machine = box(0.12, 0.14, 0.14, '#1e293b', 0.3, 0.4);
    machine.position.set(-0.24, 0.31, -0.14);
    [-0.14, 0.16].forEach((z) => {
      const tableTop = cyl(0.12, 0.12, 0.03, 16, '#f8fafc', 0.3);
      tableTop.position.set(0.14, 0.18, z);
      const leg = cyl(0.025, 0.04, 0.18, 10, '#475569', 0.4);
      leg.position.set(0.14, 0.09, z);
      props.add(tableTop, leg);
    });
    props.add(bar, machine);
  } else if (code === 'SAN') {
    // 2 cubículos sanitarios + lavabo frontal
    const stall1 = box(0.26, 0.32, 0.28, '#e2e8f0', 0.45);
    stall1.position.set(-0.18, 0.16, -0.14);
    const stall2 = box(0.26, 0.32, 0.28, '#cbd5e1', 0.45);
    stall2.position.set(0.16, 0.16, -0.14);
    const sink = box(0.52, 0.18, 0.14, '#f8fafc', 0.25);
    sink.position.set(0, 0.09, 0.22);
    const mirror = box(0.42, 0.18, 0.02, '#93c5fd', 0.1, 0.5);
    mirror.position.set(0, 0.27, 0.28);
    props.add(stall1, stall2, sink, mirror);
  } else {
    // Fallback genérico si aparece un código nuevo
    const fallback = box(0.56, 0.32, 0.56, area.color, 0.45);
    fallback.position.set(0, 0.16, 0);
    props.add(fallback);
  }

  props.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  group.add(props);
  return group;
}
