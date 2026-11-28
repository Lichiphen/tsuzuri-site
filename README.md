# 綴（Tsuzuri）公式ホームページ

自作ビジュアルノベル向けゲームエンジン「綴（Tsuzuri）」の公式ホームページ（Hugo 構成）です。

> 本リポジトリはホームページ公開専用です。Issue・プルリクエストは受け付けておりません。
> 著作権はすべて作者（Lichiphen）に帰属します（All Rights Reserved）。詳しくは `LICENSE` をご覧ください。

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

## GitHub Pages で公開する手順（カスタムドメイン `tsuzuri.lichiphen.com`）

このフォルダはエンジン本体とは独立した Git リポジトリのため、ホームページ専用の公開リポジトリとして安全に公開できます。

1. GitHub でホームページ専用の新しいリポジトリ（例：`tsuzuri-site`）を作成します。
2. このフォルダ（`D:\_サイト制作\tsuzuri`）からリモートを追加して `main` ブランチをプッシュします。
3. `lichiphen.com` の DNS 設定で、以下の **CNAME レコード** を追加します。
   - ホスト名（名前）：`tsuzuri`
   - 値（ターゲット）：`<あなたのGitHubユーザー名>.github.io`
4. GitHub リポジトリの **Settings → Pages** で以下を設定します。
   - **Build and deployment → Source**：`GitHub Actions`
   - **Custom domain**：`tsuzuri.lichiphen.com` を入力して Save
   - DNS 反映後、**Enforce HTTPS** にチェックを入れる
5. 自動でビルドが走り、`https://tsuzuri.lichiphen.com/` で公開されます。
