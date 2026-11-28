# 綴（Tsuzuri）公式ホームページ

自作ビジュアルノベル向けゲームエンジン「綴（Tsuzuri）」の公式ホームページ（Hugo 構成）です。

## ディレクトリ構成

- `hugo.toml` — サイト設定・外部リンク・OGP 設定
- `content/_index.md` — トップページのメタデータ
- `data/features.yaml` — 「綴」でできることの一覧データ
- `data/faq.yaml` — アコーディオン Q&A のデータ
- `layouts/` — HTML テンプレート
- `assets/css/style.css` — スタイルシート
- `assets/js/main.js` — フェードイン・アコーディオン用の最小限スクリプト
- `static/images/` — トップページのキービジュアルパーツ・OGP 画像
- `.github/workflows/hugo.yml` — GitHub Pages 自動公開ワークフロー

## ビルド方法

```powershell
hugo --minify
```

`public/` フォルダに静的ファイル一式が出力されます。

## GitHub Pages で公開する手順

1. GitHub で新しいリポジトリを作成します。
2. `hugo.toml` の `baseURL` を公開先 URL（例：`https://<ユーザー名>.github.io/<リポジトリ名>/`）に書き換えます。
3. このフォルダから `main` ブランチを GitHub へプッシュします。
4. GitHub リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選びます。
5. 自動でビルドが走り、サイトが公開されます。
