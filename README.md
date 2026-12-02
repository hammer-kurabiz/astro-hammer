# 東和精工株式会社 TOPページ

チームのAstro学習課題として作成した、架空の金属部品加工会社のサイトです。原稿、デザイン、および写真は課題資料を使用しています。[課題資料とデザイン見本](https://github.com/hammer-kurabiz/astro-practice)

## 確認環境

| ツール | バージョン |
| --- | --- |
| Node.js | 24.15.0 |
| npm | 11.12.1 |
| Astro | 7.4.13 |

## 起動

プロジェクトのルートで実行します。

```sh
npm ci
npm run dev
```

ターミナルに表示されたURLを開きます。既定では `http://localhost:3000/hamaoka/astro/` です。

## ビルドとプレビュー

```sh
npm run build
npm run preview
```

静的ファイルは `build/` に生成されます。開発サーバーを起動中の場合は停止してからプレビューを起動するか、`npm run preview -- --port 4321` のように別のポートを指定できます。

公開先の `/hamaoka/astro/` に `build/` の中身をフォルダ構成ごとアップロードします。公開先を変更するときは、`astro.config.mjs` の `site` と `base`、`public/robots.txt` のサイトマップURLを合わせて更新します。

## ファイル構成

- `src/pages/index.astro` にトップページの構成、`src/layouts/BaseLayout.astro` に共通のHTMLの枠を置いています。
- `src/components/` にヘッダー・フッター・サービスカードを置いています。
- `src/data/` のJavaScript配列からお知らせとサービスを描画します。
- `src/assets/scss/` に共通・トップページ用のSCSS、`src/assets/js/header.js` にメニューの操作、`src/assets/img/top/` に支給写真を置いています。

自己チェックの結果は [REVIEW.md](REVIEW.md) に記載しています。
