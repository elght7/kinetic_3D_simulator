KINETIC — 3D物理実験室 v2
GitHub Pages公開方法：
1. ZIPの中身（index.html・app.js・style.css・physics.js・environment.js・vendorフォルダ）をそのままGitHubリポジトリのルートへアップロード。
2. Settings > Pages > Build and deployment を Deploy from a branch にし、main / (root) を指定。
3. 発行されたURLを開いてください。ビルドやCDNは不要です。
ローカルではファイルを直接開くのではなくローカルHTTPサーバーを使ってください（例: python -m http.server 8000）。
3D描画: Three.js r170 / 物理演算: Cannon-es 0.20.0（ライセンスはvendor内）。
WebGL非対応の場合は簡易3D互換描画を使用します。人体や車両の実際の安全性・損傷予測には使えません。
高速衝突は計算刻みの自動細分化で改善していますが、連続衝突判定ではなく、極端な条件では数値誤差やすり抜けが残る可能性があります。
