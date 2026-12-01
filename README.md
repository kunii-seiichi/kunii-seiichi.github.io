# 国井精一 リンクハブ

サッカー指導者・国井精一のリンク集です。

- 公開 URL: https://kunii-seiichi.github.io/
- 作り: HTML / CSS のみ(JavaScript、フレームワーク、外部の読み込みは使っていません)
- 公開: GitHub Pages(main ブランチのルート)

## ファイル構成

```
.
├── index.html        # ページ本体(リンクはここに直接書く)
├── css/style.css     # 見た目
├── images/
│   ├── profile.webp  # プロフィール写真
│   ├── ogp.jpg       # SNS で共有されたときの画像(1200x630、300KB 以下)
│   ├── favicon.png           # ブラウザのタブのアイコン(48x48)
│   ├── apple-touch-icon.png  # スマホのホーム画面のアイコン(180x180)
│   └── icons/                # 各リンクのアイコン(SVG)
├── .gitignore
└── README.md
```

## 更新のしかた

### リンクを追加・変更する
1. `index.html` を開き、リンクの一覧の部分を探す
2. 既存のリンクを1つコピーして、URL と文字を書き換える
   - 文字は「行き先|一言」の形にする(例:`YouTube|試合分析チャンネル`)
   - 外部サイトへのリンクには `target="_blank" rel="noopener noreferrer"` を付ける
3. 保存してコミットし、main に push すると、数分で公開ページに反映される

### 画像を差し替える
- 同じファイル名で上書きする
- 写真は webp 形式で、1 枚 200KB 以下を目安にする
- OGP 画像(`images/ogp.jpg`)は 1200x630、300KB 以下にする

### 更新するときの安全上の決まり
- リンクは `https://` で始まる正式な URL を書く(短縮 URL は使わない)
- 外部のスクリプトや埋め込み(アクセス解析、SNS の埋め込み、外部フォントなど)は追加しない。`index.html` の Content-Security-Policy で読み込みを止めている
- `style=` や `onclick=` などを HTML に直接書かない(CSS は `css/` に書く。JS を足すときは `js/` に置き、`index.html` の CSP に `script-src 'self'` を追加する)
- 写真は位置情報などのメタデータを消してから置く
- 選手が写る写真や選手の名前は、本人と保護者の同意を取ってから載せる
- パスワードや API キー、個人の住所・電話番号はコミットしない

### 手元で表示を確認する
```
python3 -m http.server 8000
```
を実行して、ブラウザで http://localhost:8000/ を開く。

## 公開の設定(初回のみ・リポジトリのオーナーが行う)
Settings → Pages → Build and deployment → Source を「Deploy from a branch」にし、Branch を `main` / `/ (root)` にして保存する。
