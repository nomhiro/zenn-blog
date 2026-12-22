# AGENTS.md

このリポジトリは Zenn の技術ブログ（`articles/`、`books/`）です。記事を書く・直す・レビューするエージェントは、以下のルールに従ってください。

## Microsoft 系リンクには MVP 計測 ID を付ける（必須）

記事内の Microsoft 系ドキュメント・ブログへのリンクには、末尾にクエリパラメータ `wt.mc_id=MVP_507439` を必ず付けます（著者の Microsoft MVP 共同作成者 ID によるクリック計測用）。

### 対象

`microsoft.com` 配下で、読者が開く記事・ドキュメント・ブログのページ。例:

- `learn.microsoft.com`
- `techcommunity.microsoft.com`
- `azure.microsoft.com`
- `devblogs.microsoft.com`
- `support.microsoft.com`
- `www.microsoft.com`、`news.microsoft.com`、`blogs.microsoft.com`、`developer.microsoft.com` など

本文のリンク、`[テキスト](URL)` 形式、リンクカード用の URL 単独行、参考リンク一覧のすべてが対象です。

### 付け方

| 元の URL | 付与後 |
| --- | --- |
| `?` が無い | `https://learn.microsoft.com/ja-jp/azure/foundry/?wt.mc_id=MVP_507439` |
| 既に `?` がある | `https://learn.microsoft.com/ja-jp/azure/foundry/x?tabs=python&wt.mc_id=MVP_507439` |
| `#` アンカーがある | `https://learn.microsoft.com/ja-jp/azure/foundry/x?wt.mc_id=MVP_507439#section`（`#` の前に付ける） |

- 既に `wt.mc_id=` が付いているリンクには重複して付けない（別の値なら `MVP_507439` に置き換える）。
- MVP のレガシ ID（`6522587`）はリンクには使わない。

### 対象外

- コードブロック・インラインコード内の URL（API エンドポイント、スキーマ URL、コマンド例など。動作が変わるため）
- `portal.azure.com`、`ai.azure.com` などの管理ポータル、`*.services.ai.azure.com` などのサービスエンドポイント、`schema.management.azure.com`
- GitHub（`github.com/microsoft/...` や `github.com/Azure/...`）など microsoft.com 以外のドメイン

### 過去記事について

このルールは新しく書く記事と、手を入れた記事に適用します。過去記事を一括で置換するのは、著者から頼まれたときだけにしてください。

## 執筆・レビュー用の Skill

- 執筆: `.claude/skills/zenn-tech-blog/`（文体は `references/style-guide.md`）
- レビュー: `.claude/skills/zenn-review/`
