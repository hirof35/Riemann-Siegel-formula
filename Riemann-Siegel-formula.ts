/**
 * リーマン・ジーゲル公式の θ(t)（テータ関数）の近似計算
 * θ(t) ≈ (t / 2) * ln(t / (2π)) - t / 2 - π / 8 + 1 / (48t)
 */
function siegelTheta(t: number): number {
  const twoPi = 2 * Math.PI;
  return (
    0.5 * t * Math.log(t / twoPi) -
    0.5 * t -
    Math.PI / 8 +
    1 / (48 * t)
  );
}

/**
 * ハーディの Z関数 Z(t) の近似計算
 * 臨界線 s = 1/2 + it 上で実数値をとり、|ζ(1/2 + it)| と同じ絶対値を持つ。
 * Z(t) = 0 となる t がリーマンゼータ関数の非自明な零点に対応する。
 */
function hardyZ(t: number): number {
  const N = Math.floor(Math.sqrt(t / (2 * Math.PI)));
  const theta = siegelTheta(t);

  let sum = 0;
  for (let n = 1; n <= N; n++) {
    sum += Math.cos(theta - t * Math.log(n)) / Math.sqrt(n);
  }

  // リーマン・ジーゲル公式の主要項（2 * sum）
  // より高精度にする場合は剰余項 R(t) を追加します
  return 2 * sum;
}

/**
 * 二分法を用いて区間 [a, b] 内の Z(t) = 0 の根（零点）を高精度に求める
 */
function findZeroBisection(
  a: number,
  b: number,
  tolerance = 1e-12,
  maxIterations = 100
): number {
  let left = a;
  let right = b;
  let fLeft = hardyZ(left);

  for (let i = 0; i < maxIterations; i++) {
    const mid = 0.5 * (left + right);
    const fMid = hardyZ(mid);

    if (Math.abs(fMid) < tolerance || (right - left) * 0.5 < tolerance) {
      return mid;
    }

    if ((fLeft < 0 && fMid > 0) || (fLeft > 0 && fMid < 0)) {
      right = mid;
    } else {
      left = mid;
      fLeft = fMid;
    }
  }

  return 0.5 * (left + right);
}

/**
 * 指定した範囲 [tStart, tEnd] でステップ幅 dt ごとに符号変化を検出し、零点を探索する
 */
function findRiemannZeros(
  tStart: number,
  tEnd: number,
  dt = 0.05
): number[] {
  const zeros: number[] = [];
  let prevT = Math.max(1, tStart);
  let prevZ = hardyZ(prevT);

  for (let t = prevT + dt; t <= tEnd; t += dt) {
    const currZ = hardyZ(t);

    // 符号が変わった区間に零点があるとみなす
    if ((prevZ < 0 && currZ > 0) || (prevZ > 0 && currZ < 0)) {
      const zero = findZeroBisection(prevT, t);
      zeros.push(zero);
    }

    prevT = t;
    prevZ = currZ;
  }

  return zeros;
}

// --- 実行例 ---
// 最初のいくつかの非自明な零点（t ≈ 14.1347, 21.0220, 25.0109, 30.4249, 32.9351 ...）を探索
const zeros = findRiemannZeros(1, 50, 0.05);

console.log(`検出された零点の数: ${zeros.length}`);
zeros.forEach((z, index) => {
  console.log(`零点 #${index + 1}: s = 0.5 + ${z.toFixed(10)}i`);
});
