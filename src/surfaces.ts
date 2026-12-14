import * as T from "three";
import atlasUrl from "./materials.png";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { hash } from "./game";

function foliage() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d")!;
  let seed = 1;
  const rnd = () => hash(842, seed++) / 4294967296;
  for (let i = 0; i < 51; i++) {
    const a = rnd() * Math.PI * 2,
      r = Math.sqrt(rnd()),
      x = 256 + 180 * r * Math.cos(a),
      y = 192 + 120 * r * Math.sin(a);
    ctx.strokeStyle = "#4d392c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(256, 306);
    ctx.quadraticCurveTo(x, 290, x, y);
    ctx.stroke();
    for (let j = 0; j < 51; j++) {
      const t = rnd() * Math.PI * 2,
        l = Math.sqrt(rnd()),
        px = x + 68 * l * Math.cos(t),
        py = y + 56 * l * Math.sin(t);
      const c = 86 + Math.floor(rnd() * 83 + (270 - py) * 0.31);
      ctx.fillStyle = "rgb(" + c + "," + c + "," + c + ")";
      ctx.beginPath();
      ctx.ellipse(
        px,
        py,
        3 + rnd() * 9,
        2 + rnd() * 4,
        t * 0.54,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }
  return new T.CanvasTexture(canvas);
}
function rock() {
  const g = new T.IcosahedronGeometry(0.5, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const k =
      1 + 0.12 * Math.sin(x * 19 + z * 6) + 0.06 * Math.cos(27 * y + z * 17);
    p.setXYZ(i, x * k, y * (1.36 - y * y * 1.5) * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}

export function surfaces() {
  const atlas = new T.TextureLoader().load(atlasUrl);
  atlas.colorSpace = T.SRGBColorSpace;
  atlas.anisotropy = 4;
  function scan(g: T.BufferGeometry, x: number, y: number) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, x + 0.01 + 0.48 * uv.getX(i), y + 0.01 + 0.48 * uv.getY(i));
    return g;
  }
  const lit = new T.MeshStandardMaterial({ roughness: 0.83 });
  const scanned = new T.MeshStandardMaterial({
    map: atlas,
    bumpMap: atlas,
    bumpScale: 0.28,
    roughness: 0.84,
  });
  const batch = (
    g: T.BufferGeometry,
    material: T.Material = lit,
    max = 256,
    cast = false,
    receive = true,
  ) => {
    const mesh = new T.InstancedMesh(g, material, max);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    return mesh;
  };
  const gold = new T.MeshStandardMaterial({
    metalness: 0.38,
    roughness: 0.26,
    emissive: 0x8f4100,
    emissiveIntensity: 0.57,
  });
  return [
    batch(new T.BoxGeometry(), lit, 1800, true),
    batch(scan(rock(), 0, 0), scanned, 160, true),
    batch(new T.CylinderGeometry(0.31, 0.5, 1, 10), lit, 650, true),
    batch(new T.ConeGeometry(0.51, 1, 12)),
    batch(new T.CylinderGeometry(0.5, 0.5, 1, 12), lit, 480),
    batch(
      new T.SphereGeometry(0.5, 16, 12),
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0.21,
        depthWrite: false,
      }),
      6,
      false,
      false,
    ),
    batch(
      scan(new RoundedBoxGeometry(1, 1, 1, 1, 0.042), 0, 0.5),
      scanned,
      850,
    ),
    batch(scan(new T.BoxGeometry(), 0.5, 0.5), scanned, 880, true),
    batch(scan(new T.BoxGeometry(), 0.5, 0), scanned, 480, true),
    batch(
      new T.PlaneGeometry(),
      new T.MeshLambertMaterial({
        map: foliage(),
        side: T.DoubleSide,
        alphaTest: 0.48,
      }),
      650,
      true,
      false,
    ),
    batch(
      new T.SphereGeometry(0.5, 12, 10),
      new T.MeshStandardMaterial({
        emissive: 0xff3d08,
        emissiveIntensity: 0.88,
      }),
      100,
    ),
    batch(new T.CylinderGeometry(0.5, 0.5, 1, 20), gold, 220),
    batch(new T.TorusGeometry(0.43, 0.044, 6, 28), gold, 190),
    batch(
      new T.OctahedronGeometry(0.5),
      new T.MeshStandardMaterial({
        flatShading: true,
        roughness: 0.15,
        metalness: 0.18,
      }),
    ),
    batch(new T.SphereGeometry(0.5, 12, 10), lit, 120, true),
    batch(new T.BoxGeometry(), gold, 220),
    batch(scan(new T.BoxGeometry(), 0, 0.5), scanned, 840),
  ];
}
