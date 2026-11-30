# Astro チーム学習

課題「AstroでコーポレートサイトのTOPページを構築する」の実装用リポジトリです。デザイン見本、必須要件、レビュー用チェックシートは [astro-practice](https://github.com/hammer-kurabiz/astro-practice) にあります。TOPページは `src/pages/index.astro` から実装します。

## 開発環境

Node.js 22.23.4 以上、npm 9.6.5 以上が必要です。初期構成は Node.js 24.15.0、npm 11.12.1、Astro 7.4.13 で確認しました。

## ローカルで起動する

```sh
git clone https://github.com/hammer-kurabiz/astro-hammer.git
cd astro-hammer
npm ci
npm run dev
```

ブラウザで [http://localhost:4321](http://localhost:4321) を開きます。

## ビルドする

```sh
npm run build
npm run preview
```

静的ファイルは `dist/` に出力されます。プレビューのURLは `npm run preview` 実行時に表示されます。
