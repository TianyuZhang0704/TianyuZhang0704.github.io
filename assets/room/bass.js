import * as THREE from './three.module.min.js';

// The bridge is (0, 0) in the plane of the photographed instrument.
export function bass() {
  const group = new THREE.Group();
  const material = (color, emissive, roughness = 0.4, metalness = 0.1) =>
    new THREE.MeshStandardMaterial({color, emissive, roughness, metalness});
  const ivory = material(0xfffbf5, 0x4a475f, 0.23);
  const pearl = material(0xe0def9, 0x423b62, 0.21, 0.24);
  const maple = material(0xf9dfb9, 0x493035);
  const ebony = material(0x292033, 0x0f0719);
  const chrome = material(0xbbc7db, 0x373752, 0.19, 0.55);
  const black = material(0x141223, 0x03020b, 0.32);
  const steel = material(0x403e57, 0x090819, 0.3, 0.35);

  // Little flecks of blue, pink and ivory in the pearl scratchplate.
  const chips = new Uint8Array(64 * 64 * 4);
  const palette = [0xffffff, 0xfff6ef, 0x888adb, 0xabbafd, 0xd7c5fe, 0xf2f8ff];
  for (let i = 0; i < chips.length; i += 4) {
    const c = palette[Math.floor(Math.abs(Math.sin(i * 119.33)) * palette.length) % palette.length];
    chips.set([c >> 16, (c >> 8) & 255, c & 255, 255], i);
  }
  const map = new THREE.DataTexture(chips, 64, 64);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1 / 235, 1 / 185);
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  pearl.map = map;

  // Bake the hardware into one draw per material, including the frets and strings.
  const parts = new Map();
  const lean = new THREE.Matrix4().makeRotationX(-0.078).setPosition(0, 147, 0);
  let onStand = false;
  function add(geometry, mat) {
    if (!onStand) geometry.applyMatrix4(lean);
    geometry.scale(0.002, 0.00186, 0.00186);
    if (!parts.has(mat)) parts.set(mat, []);
    parts.get(mat).push(geometry.index ? geometry.toNonIndexed() : geometry);
  }
  function plate(shape, z, depth, bevel, mat) {
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth, bevelEnabled: !!bevel, bevelSize: bevel, bevelThickness: bevel,
      bevelSegments: 2, curveSegments: 6,
    });
    add(geometry.translate(0, 0, z), mat);
  }
  function box(x, y, z, w, h, d, mat) {
    add(new THREE.BoxGeometry(w, h, d).translate(x, y, z), mat);
  }
  const vector = xyz => new THREE.Vector3(...xyz);
  function rod(start, end, radius, mat, sides = 8) {
    const a = vector(start), b = vector(end);
    const axis = b.clone().sub(a);
    const g = new THREE.CylinderGeometry(radius, radius, axis.length(), sides);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize()));
    add(g.translate(...a.lerp(b, 0.5).toArray()), mat);
  }
  function wire(points, radius, mat) {
    const curve = new THREE.CatmullRomCurve3(points.map(vector));
    add(new THREE.TubeGeometry(curve, points.length * 3, radius, 6), mat);
  }
  function disc(x, y, z, r, height, mat) {
    rod([x, y, z], [x, y, z + height], r, mat, 12);
  }

  // Offset waist, deep lower cutaway and extended upper horn.
  const body = new THREE.Shape();
  body.moveTo(0, -56);
  body.bezierCurveTo(-103, -36, -154, -14, -152, 78);
  body.bezierCurveTo(-151, 148, -95, 206, -96, 260);
  body.bezierCurveTo(-96, 312, -143, 367, -113, 439);
  body.bezierCurveTo(-105, 462, -79, 459, -78, 436);
  body.bezierCurveTo(-76, 398, -71, 362, -39, 359);
  body.lineTo(48, 359);
  body.bezierCurveTo(63, 350, 47, 301, 78, 299);
  body.bezierCurveTo(108, 298, 102, 366, 115, 369);
  body.bezierCurveTo(130, 377, 147, 329, 143, 297);
  body.bezierCurveTo(143, 247, 97, 177, 111, 135);
  body.bezierCurveTo(123, 101, 175, 67, 168, 13);
  body.bezierCurveTo(161, -65, 86, -71, 0, -56);
  plate(body, -34, 68, 7, ivory);
  rod([0, -56, 0], [0, -74, 0], 8, chrome);
  rod([-97, 453, 0], [-97, 469, 0], 8, chrome);

  const guard = new THREE.Shape();
  guard.moveTo(-44, 353);
  guard.bezierCurveTo(-65, 347, -28, 288, -60, 218);
  guard.bezierCurveTo(-78, 171, -59, 138, -24, 136);
  guard.lineTo(60, 136);
  guard.lineTo(103, 158);
  guard.bezierCurveTo(100, 222, 160, 316, 115, 357);
  guard.bezierCurveTo(109, 323, 99, 291, 72, 292);
  guard.bezierCurveTo(41, 293, 60, 344, 38, 353);
  guard.closePath();
  plate(guard, 42, 3, 1, pearl);
  for (const [x, y] of [[-47, 187], [-37, 335], [41, 305], [115, 325], [109, 229], [91, 166]]) {
    disc(x, y, 46, 3, 1, steel);
  }

  const controls = new THREE.Shape();
  controls.moveTo(103, 155);
  controls.bezierCurveTo(111, 109, 174, 63, 148, 31);
  controls.bezierCurveTo(122, 12, 80, 85, 58, 114);
  controls.quadraticCurveTo(43, 136, 103, 155);
  plate(controls, 42, 3, 1, chrome);
  for (const [x, y] of [[76, 128], [98, 104], [119, 74]]) {
    disc(x, y, 46, 13, 14, black);
    disc(x, y, 60, 10, 3, steel);
    box(x, y + 6, 64, 2.5, 7, 2, ivory);
  }
  disc(137, 44, 46, 10, 18, black);
  disc(137, 44, 64, 7, 21, chrome);

  // Maple neck, dark rosewood fingerboard and twenty equal-tempered frets.
  const neck = new THREE.Shape();
  neck.moveTo(-35, 262);
  neck.lineTo(-19, 890);
  neck.lineTo(19, 890);
  neck.lineTo(35, 262);
  neck.closePath();
  plate(neck, 8, 36, 3, maple);
  plate(neck, 46, 7, 1, ebony);
  const fret = n => 890 * Math.pow(2, -n / 12);
  for (let n = 1; n <= 20; n++) {
    const y = fret(n);
    box(0, y, 55, 84 - y * 0.05, 1.7, 2, chrome);
    const mid = (y + fret(n - 1)) / 2;
    if ([3, 5, 7, 9, 15, 17, 19].includes(n)) disc(0, mid, 54, 4.4, 1, ivory);
    if (n === 12) for (const x of [-14, 14]) disc(x, mid, 54, 4, 1, ivory);
  }
  box(0, 887, 54, 42, 6, 12, ivory);

  const head = new THREE.Shape();
  head.moveTo(-19, 889);
  head.bezierCurveTo(-20, 907, -48, 902, -41, 937);
  head.lineTo(-5, 1089);
  head.bezierCurveTo(14, 1147, 82, 1098, 42, 1055);
  head.bezierCurveTo(20, 1034, 66, 955, 53, 939);
  head.bezierCurveTo(44, 924, 20, 930, 19, 889);
  head.closePath();
  plate(head, 0, 32, 3, maple);
  disc(16, 954, 35, 7, 10, chrome);
  for (const y of [90, 167]) {
    box(0, y, 50, 92, 18, 14, black);
    for (const x of [-38, 38]) disc(x, y, 57, 2.5, 1, chrome);
  }
  box(0, -2, 45, 79, 42, 7, chrome);
  box(0, -21, 52, 79, 5, 14, steel);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 18, nx = (i - 1.5) * 10;
    const tx = -19 + 11 * i, ty = 922 + 47 * i;
    disc(tx, ty, 35, 11, 5, steel);
    disc(tx, ty, 40, 7, 15, chrome);
    rod([tx, ty, 15], [tx - 47, ty + 10, 15], 4, chrome);
    for (const [dx, dy] of [[-47, 1], [-55, 12], [-44, 21]]) {
      disc(tx + dx, ty + dy, 12, 9, 6, steel);
    }
    box(x, -4, 54, 14, 20, 13, steel);
    rod([x - 6, 2, 57], [x + 6, 2, 57], 5, chrome);
    for (const y of [90, 167]) {
      for (const dx of [-4, 4]) disc(x + dx, y, 57, 2.6, 1, chrome);
    }
    const gauge = 1.35 - 0.18 * i;
    rod([x, -22, 62], [nx, 889, 60], gauge, chrome, 5);
    rod([nx, 889, 60], [tx, ty, 48], gauge, chrome, 5);
  }

  onStand = true;
  rod([0, 14, -106], [0, 833, -106], 10, black);
  rod([0, 484, -106], [0, 519, -106], 13, steel);
  for (const s of [-1, 1]) {
    rod([0, 106, -106], [s * 137, 12, 99], 9, black);
    rod([s * 126, 14, 84], [s * 147, 14, 117], 14, steel);
    const y = s < 0 ? 96 : 71;
    wire([[0, 125, -106], [s * 89, y + 3, -71], [s * 89, y, 48], [s * 89, y + 41, 66]], 10, black);
    wire([[0, 828, -106], [s * 40, 828, -98], [s * 40, 828, 8]], 8, black);
  }
  const cord = [[137, 197, 81], [152, 161, 112], [171, 48, 97], [160, 13, 61]];
  for (let i = 0; i <= 32; i++) {
    const t = i * Math.PI / 8;
    cord.push([112 + (75 - i) * Math.cos(t), 6 + i / 4, -32 + (91 - i) * Math.sin(t)]);
  }
  wire(cord, 4.5, black);

  for (const [mat, geometries] of parts) {
    const merged = new THREE.BufferGeometry();
    for (const key of ['position', 'normal', 'uv']) {
      const attrs = geometries.map(g => g.getAttribute(key));
      const values = new Float32Array(attrs.reduce((n, a) => n + a.array.length, 0));
      let offset = 0;
      for (const attr of attrs) {
        values.set(attr.array, offset);
        offset += attr.array.length;
      }
      merged.setAttribute(key, new THREE.BufferAttribute(values, attrs[0].itemSize));
    }
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
