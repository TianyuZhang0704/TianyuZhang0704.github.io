import * as THREE from './three.module.min.js';

// Draw the tiny landscape at its native pixel resolution.
function sunset() {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 120;
  const ctx = canvas.getContext('2d');
  function rect(color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 74);
  ['#402396', '#aa36e3', '#ff438f', '#ffae54'].forEach((color, i) =>
    sky.addColorStop(i / 3, color));
  rect(sky, 0, 0, 320, 74);
  for (let i = 0; i < 45; i++) rect('#ffd3de', 73 * i % 320, 17 * i % 31, 1, 1);

  for (let y = -27; y < 26; y++) {
    const r = Math.sqrt(27 ** 2 - y ** 2);
    if (y > 2 && y % 6 < 2) continue;
    rect(y < 0 ? '#fff69b' : '#ffb74e', 174 - r, 38 + y, r * 2, 1);
  }
  for (let x = 0; x < 320; x++) {
    const edge = Math.abs(174 - x) / 174;
    const ridge = 63 - edge * (33 + 10 * Math.sin(.15*x)) - 5 * Math.cos(.43*x);
    rect('#913db4', x, ridge, 1, 74 - ridge);
    const tower = Math.cos(Math.floor(x / 6) * 35);
    const height = (16 + tower * 18) * edge + 6;
    rect('#382183', x, 71 - height, 1, height);
    if (x % 3 === 1) rect('#ff57b5', x, 74 - height, 1, 2);
  }
  const dark = '#180f54';
  for (const [x, y, lean] of [[20, 12, 1], [65, 31, 1], [98, 44, 1], [246, 41, -1], [287, 18, -1]]) {
    const scale = (74 - y) / 60;
    for (let i = 0; i < 63; i++) {
      rect(dark, x - i * .14 * lean, y + i * scale, 3 + i * .04, 2);
    }
    for (let i = -3; i <= 3; i++) {
      for (let j = 0; j < 25; j++) {
        rect(dark, x + j * i * scale * .53, y + scale * (j * Math.abs(i) * .27 - 17 * Math.sin(j / 10)), 3, 5 - j / 7);
      }
    }
  }
  rect('#251258', 0, 69, 320, 51);
  for (let y = 0; y < 51; y++) {
    const x = 170 - Math.sin(y * .093) * 16;
    const radius = 9 + 3.1 * y;
    rect(y % 9 < 4 ? '#ff2d84' : '#ffd5fc', x - radius * 1.16, y + 69, radius * 2.32, 1);
    rect('#54eaff', x - radius, y + 69, radius * 2, 1);
    rect('#382674', x - radius * .96, y + 69, radius * 1.92, 1);
    if (Math.floor(Math.sqrt(y) * 1.7) % 2) {
      for (const s of [-1, 1]) rect('#ffecdb', x + s * radius * .36, y + 69, radius * .035 + 1, 1);
    }
  }
  rect('#170937', 126, 103, 68, 5);
  rect('#ff496b', 139, 85, 42, 18);
  rect('#120e40', 142, 87, 36, 7);
  rect('#d32458', 129, 92, 62, 12);
  rect('#ff8359', 129, 92, 62, 3);
  rect('#1d134b', 131, 95, 58, 6);
  for (const x of [133, 170]) rect('#fff6bf', x, 96, 17, 4);
  rect('#6eeaff', 156, 99, 8, 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  return texture;
}

export function sim() {
  const rig = new THREE.Group();
  const ink = 0x141125, graphite = 0x34314c, steel = 0x8a8aa5;
  const red = 0xf5274e, coral = 0xff445c, blue = 0x64eaff, white = 0xffedce;
  const paint = [], lights = [];
  function add(geometry, color, x, y, z, tilt = 0) {
    geometry.rotateX(tilt).translate(x, y, z);
    const target = color === coral || color === blue || color === white ? lights : paint;
    target.push([geometry.index ? geometry.toNonIndexed() : geometry, new THREE.Color(color)]);
  }
  function box(color, w, h, d, x, y, z, tilt) {
    add(new THREE.BoxGeometry(w, h, d), color, x, y, z, tilt);
  }
  function panel(points, depth) {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(shape, {
      depth, bevelThickness: .012, bevelSize: .014, bevelSegments: 2
    }).translate(0, 0, -depth / 2);
  }
  // Static components share two draws, one shaded and one for LEDs.
  function batch(parts, material) {
    const position = [], normal = [], color = [];
    for (const [geometry, tint] of parts) {
      const attributes = geometry.attributes;
      position.push(...attributes.position.array);
      normal.push(...attributes.normal.array);
      for (let i = 0; i < attributes.position.count; i++) color.push(tint.r, tint.g, tint.b);
    }
    const merged = new THREE.BufferGeometry();
    for (const [name, values] of Object.entries({ position, normal, color })) {
      merged.setAttribute(name, new THREE.Float32BufferAttribute(values, 3));
    }
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = mesh.receiveShadow = parts === paint;
    rig.add(mesh);
  }

  // Curved display, bezel and monitor stand.
  function bend(geometry) {
    const p = geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + .225 * p.getX(i) ** 2);
    geometry.computeVertexNormals();
    return geometry;
  }
  add(bend(new THREE.BoxGeometry(2.15, .84, .07, 32)), ink, 0, 1.33, -1.27);
  const screen = new THREE.Mesh(bend(new THREE.PlaneGeometry(2.065, .76, 32)),
    new THREE.MeshBasicMaterial({ map: sunset(), toneMapped: false }));
  screen.position.set(0, 1.335, -1.233);
  rig.add(screen);
  box(blue, .11, .009, .01, 0, .93, -1.23);
  box(graphite, .11, 1.12, .095, 0, .69, -1.31);

  // Pedal box, side rails and sloping wheel supports.
  box(ink, .94, .095, .4, 0, .115, -1.17);
  box(ink, .94, .09, .66, 0, .12, .76);
  box(graphite, .65, .05, .42, 0, .196, -.94, -.2);
  for (const x of [-.2, 0, .2]) {
    box(ink, .09, .2, .04, x, .285, -.97, -.43);
    box(steel, .105, .13, .02, x, .34, -.975, -.43);
  }
  for (const s of [-1, 1]) {
    const x = .436 * s;
    for (const z of [-1.13, 1.05]) box(ink, .17, .09, .25, x, .045, z);
    box(graphite, .095, .115, 2.61, x, .13, -.02);
    box(coral, .01, .022, 2.45, .486 * s, .14, -.02);
    box(ink, .09, .75, .11, x, .445, -.505, .43);
    box(red, .01, .68, .064, .484 * s, .455, -.5, .43);
    box(graphite, .105, .12, .9, .28 * s, .20, .74);
  }
  box(graphite, .96, .05, .34, 0, .767, -.397);
  box(ink, .38, .19, .32, 0, .89, -.38);
  box(graphite, .22, .06, .32, .505, .512, .11);
  add(new THREE.CylinderGeometry(.018, .048, .135, 12), steel, .5, .593, .14);
  add(new THREE.SphereGeometry(.058, 12, 8), ink, .5, .68, .14);
  add(new THREE.SphereGeometry(.034, 12, 8), red, .5, .712, .14);

  function wheel(geometry, color) { add(geometry, color, 0, .916, -.091, -.36); }
  wheel(new THREE.TorusGeometry(.251, .035, 10, 40), ink);
  for (const s of [-1, 1]) {
    wheel(new THREE.TorusGeometry(.251, .038, 10, 10, .94).rotateZ(s === 1 ? -.47 : Math.PI - .47), red);
    wheel(new THREE.BoxGeometry(.24, .076, .041).translate(s * .113, 0, 0), graphite);
    wheel(new THREE.SphereGeometry(.021, 10, 6).translate(s * .14, 0, .022), s === 1 ? coral : blue);
  }
  wheel(new THREE.BoxGeometry(.064, .21, .04).translate(0, -.116, 0), graphite);
  wheel(new THREE.CylinderGeometry(.088, .085, .21, 16).rotateX(Math.PI/2).translate(0, 0, -.05), ink);
  wheel(new THREE.BoxGeometry(.03, .076, .076).translate(0, .251, 0), white);
  wheel(new THREE.BoxGeometry(.063, .026, .01).translate(0, 0, .057), coral);

  // Bucket seat with side bolsters, racing stripes and harness openings.
  box(ink, .745, .11, .78, 0, .295, .66);
  box(graphite, .645, .095, .73, 0, .38, .65, .08);
  const outline = [[-.29, 0], [-.27, .36], [-.39, .64], [-.37, .73],
    [-.24, .81], [-.192, 1.043], [-.14, 1.079], [.14, 1.079],
    [.192, 1.043], [.24, .81], [.37, .73], [.39, .64], [.27, .36], [.29, 0]];
  add(panel(outline, .11), ink, 0, .314, .934, .28);
  for (const s of [-1, 1]) {
    const side = [[-.05, .31], [.08, .237], [.73, .237], [.72, .36],
      [.38, .426], [.22, .516], [.045, .516]];
    add(panel(side, .083).rotateY(-Math.PI/2), red, s * .35, 0, .253);
    const wing = [[.65, .36], [.902, .36], [1.113, .997], [.909, .997],
      [.808, .83], [.805, .632]];
    add(panel(wing, .098).rotateY(-Math.PI/2), red, s * .295, 0, 0);
    const ribbon = [[.16, .03], [.232, .03], [.208, .39], [.323, .665],
      [.16, .789], [.115, 1.043], [.066, 1.043], [.082, .749], [.192, .613], [.127, .376]];
    add(panel(ribbon.map(([x, y]) => [s * x, y]), .01), red, 0, .296, 1.002, .28);
    box(steel, .139, .084, .04, s * .128, 1.012, 1.222, .28);
    box(ink, .108, .06, .045, s * .128, 1.012, 1.234, .28);
    add(new THREE.BoxGeometry(.038, .098, .02).rotateZ(-.48), white,
      s * .032, 1.199, 1.282, .28);
  }
  batch(paint, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .54 }));
  batch(lights, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  return rig;
}
