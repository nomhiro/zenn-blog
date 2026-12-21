---
title: "GitHub Copilot AppのカスタムCanvasで、人とAIの業務分担からエージェントを設計する"
emoji: "🗂️"
type: "tech"
topics: ["githubcopilot", "foundry", "azure", "aiagent"]
published: true
---

ヘルプデスクの回答案をAIに作らせる場合でも、できた案を誰が確認して送るか、FAQにないとき誰が調べるかは先に決めておく必要があります。エージェント単体から作ると、前後のやり取りをあとから詰め直すことになります。

[なんでもCopilot #104](https://nandemo.connpass.com/event/409142/)（[登壇スライド](https://www.docswell.com/s/shirokuma/5Y8R1P-nanncopa-githubcopilotapp-workflow)）では、自作Canvas「**業務AI開発ワークベンチ**」で人とAIの分担を整理し、Microsoft FoundryのHosted Agent開発へつなぐ流れを紹介しました。

改めて、どういう作りになっているのかも含めてブログにします！

![ヒアリング記録からカスタムCanvasでの業務整理を経て、Foundryの開発・テストへ進む3段階の全体像](/images/copilot-app-canvas-foundry-workflow/overview-sketch.png)

## Chatで記録を読み、Canvasでフローを確認する

Canvasは、Copilot Appの右側で**人とCopilotが同じデータを見て編集できる画面**です。

- 新しい作業フォルダでは空の状態から始まる
- 備品購買の架空例は「サンプルを見る」から閲覧専用で開ける
- サンプルから自分のフローを上書きしたり、開発を依頼したりはできない

再確認には、発表用のヒアリングを短くした架空のメモを使いました。

> 社員から問い合わせが来たら、受付システムでチケットを起票します。まずAIで通常質問・権限やパスワード申請・システム障害の3種別に分類し、情報が足りなければ社員へ追記を求めます。通常質問はFAQをもとにAIが回答案を作り、ヘルプデスク担当者が確認して送信します。FAQに該当がないか根拠が弱ければ、回答案を作らず担当者が調査します。権限変更やパスワード発行、障害対応はAIに任せず情シス権限管理が承認を確認して対応します。回答後は履歴を保存し、新しい解決策はFAQ候補に残します。FAQの更新担当や緊急障害の基準は未定で、一次回答30分以内は目標の候補です。工程ごとの作業時間は確認していません。

このメモをChatに添付し、次のように依頼します。

```text
この記録から、業務AI開発ワークベンチに業務フローとAI担当の設計案を作ってください。
人・AI・システムの担当を分け、何を受け渡すかと、判断できないときの引き継ぎ先を残してください。
記録にない所要時間や合格条件は推測せず、AI化の案は提案と分かるようにしてください。
今回は業務整理までです。レビュー確定、コード生成、デプロイは行わないでください。
```

![社員、受付システム、分類AI、回答案AI、ヘルプデスク、情シス権限管理の6レーン・10工程。情報不足の確認、権限や障害の情シスルート、根拠がない場合の担当者調査ルートに分岐する](/images/copilot-app-canvas-foundry-workflow/helpdesk-swimlanes.png)
*架空の記録をもとに保存した6レーン・10工程・2エージェントのフロー（再確認時の自作Canvas）*

「一次回答30分以内」は作業時間でも合意済みのSLAでもないため、**未決事項に残して工程時間は未確定**にしています。このように分岐が多い業務でも、画面を見ながら目標の採否やFAQの更新担当、緊急障害の基準を業務側と話し合えます。

## 人への引き継ぎまで決めると、テストを書ける

スイムレーン上の「回答案を作る」カードから回答案AIの設計を開き、入出力と引き継ぎ条件を書き出します。

![社員の問い合わせとFAQを入力とし、根拠があれば回答案とFAQ番号を作成、なければ担当者へ引き継ぐ境界線。直接送信・パスワード発行・権限変更はツール自体を渡さない](/images/copilot-app-canvas-foundry-workflow/handoff-boundary-sketch.png)

ポイントは2つです。

- **引き継ぎ条件がそのままテストになる**: FAQにないときに無理に答えるのか、担当者へ切り替えるのかで合格条件が変わる（今回は評価ケースの候補までで、合意済み条件は未保存）
- **権限は指示文だけに頼らない**: パスワード発行や権限変更は**ツール自体を渡さない**設計にし、社員への送信も人の担当に残す

## レビュー後にCopilotへ渡す仕組み

人が設計をレビューして「Copilotに依頼」を押すと、フローの版・工程ID・Agent IDが同じセッションのChatへ渡ります。コード生成やデプロイを実行するのは**Chat側のCopilot**です。

![自作CanvasとChatがget_flowとreplace_flowで版管理しながら連携し、レビュー後にエージェント作成・Azure疎通確認・実モデルテストの3段階をChat側で進める構成図](/images/copilot-app-canvas-foundry-workflow/architecture-handoff-sketch.png)

### 実モデルテストの安全策

- 実モデルテストは作成とは**別の依頼**に分けている
- 作成時の仕様・対象とソースのSHA-256ダイジェストが一致するときだけ進める（古い版の結果との取り違え防止）
- 新しいリソースや権限の変更が必要な場合は、Chatで内容を確認してから別に承認する

### カスタムCanvasの中身

画面はHTML・CSS・JavaScriptとローカルのNode.jsサーバーで動いています。

![Canvas画面のiframe、ローカルNode.js拡張、workflow.jsonのローカル保存、Chat側のCopilotがSSEとget_flow・replace_flowで連携する内部構造のスケッチ図解](/images/copilot-app-canvas-foundry-workflow/canvas-internals-sketch.png)

- Chatは `get_flow` と `replace_flow` の2つのアクションで読み書きする
- 人が編集したあとに古い版から保存しようとすると拒否され、競合を防げる
- 工程名やAgent設計の調整は**Canvas**、レーンや分岐の追加は**Chat**と役割を分けられる

なお、Microsoft Learnの[Hosted Agentのクイックスタート](https://learn.microsoft.com/ja-jp/azure/foundry/agents/quickstarts/quickstart-hosted-agent?wt.mc_id=MVP_507439)にあるMicrosoft Foundry Canvasとは別物です。自作Canvasを作る場合は、[GitHub公式のCanvas拡張ガイド](https://docs.github.com/ja/copilot/how-tos/github-copilot-app/working-with-canvas-extensions)の `/create-canvas` から始められます。

## 興味があればこのCanvasを試してみてください！

今回紹介した「**業務AI開発ワークベンチ**」の拡張コードは、以下のリポジトリで公開しています。追加の `npm install` は不要で、ファイルを配置するだけで動きます。

https://github.com/nomhiro/copilot-canvas-business-flow-workbench

- **すぐ試す場合**: リポジトリをクローンしてGitHub Copilot Appでそのまま開く（`.github/extensions/business-flow-workbench/` が自動で読み込まれる）
- **全プロジェクトで使う場合**: `.github/extensions/business-flow-workbench/` フォルダを `~/.copilot/extensions/business-flow-workbench/` へコピーし、Copilot Appで拡張を再読み込みする
- **チームで共有する場合**: 対象リポジトリの `.github/extensions/business-flow-workbench/` へコピーしてコミットする