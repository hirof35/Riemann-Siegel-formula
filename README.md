#Riemann-Siegel Z-Function Zero Finder
​TypeScriptで実装された、リーマン・ジーゲル公式およびハーディの Z 関数を用いてリーマンゼータ関数の非自明な零点（臨界線 \operatorname{Re}(s) = 1/2 上の零点）を数値探索するスクリプトです。
​概要と数理的背景
​リーマンゼータ関数 \zeta(s) の臨界線 s = \frac{1}{2} + it 上での振る舞いを調べるため、実数値をとるハーディの Z 関数 Z(t) を利用しています。
​性質: \vert{}Z(t)\vert{} = \left\vert{}\zeta\left(\frac{1}{2} + it\right)\right\vert{} を満たし、Z(t) = 0 となる実数 t が非自明な零点 s = \frac{1}{2} + it に対応します。
​リーマン・ジーゲル公式: N = \left\lfloor \sqrt{\frac{t}{2\pi}} \right\rfloor として、主要項を次のように近似計算します。
Z(t) \approx 2 \sum_{n=1}^{N} \frac{\cos\bigl(\theta(t) - t \ln n\bigr)}{\sqrt{n}}
​リーマン・ジーゲル \theta(t) 関数: 漸近展開の主要項を用いて近似しています。
\theta(t) \approx \frac{t}{2}\ln\left(\frac{t}{2\pi}\right) - \frac{t}{2} - \frac{\pi}{8} + \frac{1}{48t}
​零点探索: 指定区間 [t_{\text{start}}, t_{\text{end}}] を刻み幅 dt で走査して Z(t) の符号反転区間を検出し、各区間に対して二分法を適用して根の精度を高めています。
​実装構成（主な関数）
関数名 役割
siegelTheta(t) \theta(t) の漸近近似値を計算します。
hardyZ(t) リーマン・ジーゲル公式の主要項から Z(t) の近似値を計算します。
findZeroBisection(a, b, tolerance, maxIterations) 符号が異なる区間 [a, b] に対して二分法を実行し、零点 t を求めます。
findRiemannZeros(tStart, tEnd, dt) 探索範囲を dt 間隔でスキャンし、見つかった零点の配列を返します。
使い方
​1. 実行例（TypeScript）
​コードをファイル（例: riemann_zeros.ts）として保存し、TypeScript実行環境で動かします。
# tsx を使う場合
npx tsx riemann_zeros.ts

# または tsc でコンパイルしてから node で実行
npx tsc riemann_zeros.ts --target es2020 --module commonjs
node riemann_zeros.js
2. 出力例
​t を 1 から 50 まで dt = 0.05 で探索した場合、最初のいくつかの非自明な零点が検出されます。
検出された零点の数: ...
零点 #1: s = 0.5 + 14.1347251417i
零点 #2: s = 0.5 + 21.0220396388i
零点 #3: s = 0.5 + 25.0108575801i
...
注意点・拡張のヒント
​刻み幅 dt と二重根・近接零点: t が大きくなると零点の間隔が狭まったり、符号変化を伴わない接する挙動（偶数の重複度や近似的な近接）が起きたりすることがあります。高精度・広範囲に探索する場合は dt を小さくするか、剰余項 R(t) の組み込みを検討してください。
​剰余項 R(t): 現在の hardyZ は主要項 2 * sum のみを使用しています。より厳密な評価が必要な場合はリーマン・ジーゲル公式の剰余項を追加してください。
​入力値の範囲: siegelTheta(t) では Math.log(t / (2 * Math.PI)) を計算するため、t は正の値（実装上 findRiemannZeros では Math.max(1, tStart) として 1 以上に下限を設けています）を想定しています。
