---
title: "2026年の振り返りと2027年の抱負"
emoji: "🌟"
type: "idea" # tech: 技術記事 / idea: アイデア
topics: ["2026", "2027", "Azure", "AI", "振り返り"]
published: true
---

![](/images/summary-2026/cover.png)

わたしの2026年を振り返りたいと思います。

ちなみに昨年の振り返りはこちら↓  
https://zenn.dev/nomhiro/articles/summary-2025

思えば2024年くらいから仕事やPrivateで技術検証したことを、[ブログ](https://zenn.dev/nomhiro)とコミュニティでの登壇でOutputしてきました。

今年は昨年よりも、コミュニティイベントの運営や登壇が増えたなぁ　という年でした。

そして6月に、Microsoft Foundryの部門で**Microsoft MVP**を受賞しました！  
実は2025年に応募したときは一度落ちてて、、、　今年こそ！と思い申請したので、MVPになった通知が来た朝の通勤電車は忘れられません（笑）

今回は、2026年を振り返って活動のサマリーや来年の抱負的なことを書いていこうと思います。

## 活動サマリー

今まではコミュニティの参加者であることが多かったですが、運営側になることも少しずつ増え、昔からイベントを運営してくださっていたみなさんと仲良くなれる機会が多く、すんごくうれしい日々でした！

| 種別 | 2025年 | 2026年 |
|------|------|------|
| ブログ記事 | 27本 | 26本 |
| 登壇 | 9回 | 17回 |


---

## 注力していたテーマ

ブログと登壇を合わせた件数です。何気に、GitHub Copilotに関することが多くて驚きです（笑）

1. **GitHub Copilot** - 10件
   - Copilot app、Copilot CLI、Work IQ、カスタムCanvas、pdd-kitなど

2. **Microsoft Foundry** - 7件
   - Hosted Agent、ツール認証、Memory、評価機能、Copilot Harness

3. **特定業界でのAI活用** - 6件
   - 建設、自動車、製造業

4. **エージェント開発（Agent Framework / Azure Functions）** - 6件
   - AG-UI、A2A、Agent Governance Toolkit、Durable Functionsなど

5. **Decisionモデル** - 4件
   - Microsoft-Decision-1の比較、LLMとの組み合わせ

---

# 2026年の技術活動

## 1月

### 【ブログ】国土交通データプラットフォームMCPサーバーを使って建設業界でAI活用！🏗️

https://zenn.dev/nomhiro/articles/mlit-data-mcp-server-poc

国土交通省のデータに自然言語でアクセスできるMCPサーバーを調べて、建設業界でのユースケースを考えました。

### 【ブログ】【完全ガイド】Microsoft Foundry で作るAIエージェント（2026年1月）

https://zenn.dev/nomhiro/articles/microsoft-foundry-agent-poc-20260125

Foundryポータルの9つの主要機能を、どういう人がどう組み合わせて使えばいいのかも含めて解説しました。

## 2月

### 【ブログ】【Foundry続編】Microsoft Foundry の Hosted Agent を動かしながら知ろう

https://zenn.dev/nomhiro/articles/microsoft-foundry-hosted-agent

自分で書いたコードをコンテナにして、Foundry上でエージェントとして動かすHosted Agentを、Web検索アシスタントを題材に紹介しました。

### 【ブログ】PromptWizard vs Agent Lightning ~プロンプト最適化とエージェント訓練、何が違う？~

https://zenn.dev/nomhiro/articles/promptwizard-vs-agentlightning

Microsoft Researchの2つのフレームワークについて、何を進化させるものなのかを比べて、使い分けを整理しました。

### 【ブログ】Microsoft Foundry エージェントのツール認証を理解する

https://zenn.dev/nomhiro/articles/microsoft-foundry-tool-auth

エージェントがツールを呼ぶときに「誰として認証するのか」を、無人実行とユーザー代理の2パターンを動かしながらまとめました。

### 【登壇】エージェント開発とライフサイクル管理 ～構築から AgentStore 基盤まで～

https://sqlserver.connpass.com/event/382068/
https://globalai.community/chapters/tokyo/events/agentcon-tokyo/

- イベント: AgentCon - Tokyo
- 日程: 2026年2月28日

KINTOテクノロジーズの喬禹さんとの共同登壇です。前半で、AIエージェントに必要な「LLM」「コンテキスト」「アクション」の整理と、Azure Functionsを使った実装方法をお話ししました。

このイベントで聴いたMaki-sanのｽﾀｯｸﾁｬﾝの発表に感化されて、その日のうちにM5Stack CoreS3をポチりました。

## 3月

### 【ブログ】OWASP Agentic Top 10に対応する Agent Governance Toolkit を試す

https://zenn.dev/nomhiro/articles/agent-governance-toolkit-poc

エージェントが「何をするか」を実行時に制御するツールキットです。カスタマーサポートエージェントに全6コンポーネントを組み込んでみました。

### 【登壇】gpt-realtime-1.5 モデルでｽﾀｯｸﾁｬﾝ

https://75az.connpass.com/event/383389/
https://www.docswell.com/s/shirokuma/KE14R6-stack-chan

- イベント: #75azu（なごあずの集い#8）
- 日程: 2026年3月14日

2月にポチったM5Stack CoreS3で、ｽﾀｯｸﾁｬﾝと音声で会話できるようにした構成と、ハマったところをお話ししました。

## 4月

### 【ブログ】Markdown定義のAIエージェントを Azure Functions で動かす ～Declarative Agents～

https://zenn.dev/nomhiro/articles/azure-functions-declarative-agents

Markdownで定義したエージェントを、そのままAzure Functionsにデプロイする仕組みを試しました。

### 【ブログ】GitHub Copilot × Work IQ CLI で業務効率化しよう！　～エンジニアはCLIやVSCodeを使いたい～

https://zenn.dev/nomhiro/articles/copilot-workiq-skill-tps

メールや会議、Teamsの情報をターミナルから使えるWork IQ CLIと、GitHub Copilotのカスタマイズを組み合わせて、業務の進め方をチームで共有する方法を紹介しました。

### 【登壇】WorkIQ × GitHub Copilot ～エンジニアが使うならこれだ！～

https://jazug.connpass.com/event/383753/
https://www.docswell.com/s/shirokuma/K27MLG-2026-04-18-ghcopilot-workiq

- イベント: 【Global Azure】第4回 JAZUG Shizuoka
- 日程: 2026年4月18日

ブログで紹介したWork IQ CLIとGitHub Copilotの組み合わせを、浜松でお話ししました。昨年に続いてのJAZUG Shizuokaです。

## 5月

### 【ブログ】Cosmos DB Shell と CosmosDB MCP サーバー を試してみた。～ × GitHub Copilot～

https://zenn.dev/nomhiro/articles/poc-cosmosdb-shell

Cosmos DB ShellのMCPサーバー機能を使って、GitHub Copilotから自然言語でデータを分析してみました。

### 【ブログ】Microsoft Agent Framework × AG-UI をお試し

https://zenn.dev/nomhiro/articles/maf-ag-ui-generative-ui-poc

AIが状況に応じて画面の部品を選んで表示する仕組みを、レンタカーの予約アシスタントで試しました。途中で見つけた不具合はIssueで報告しています。

### 【ブログ】GitHub Copilot SDK の GitHub Models を使って、ユーザーの Copilot 利用枠から LLM を呼びたい

https://zenn.dev/nomhiro/articles/questara-github-models-rpg-learning

認定資格の学習をRPGとして遊べるWebアプリを題材に、ユーザー自身のCopilot利用枠でLLMを呼ぶ方法をまとめました。

### 【ブログ】Agent Framework と A2A で、エージェント2体を双方向につないでみた

https://zenn.dev/nomhiro/articles/agent-framework-a2a-poc-20260531

Agent Frameworkで作ったエージェント2体をA2Aでつないで、お互いに質問しながら回答をまとめるところまで動かしました。

### 【登壇】GitHub Copilot CLI × M365 Work IQ 活用ネタ

https://findy.connpass.com/event/391200/
https://www.docswell.com/s/shirokuma/KWRV9G-github-copilot-cli-workiq

- イベント: GitHub Copilot CLI を装備せよ 〜実践テクニック共有会 LT Night〜
- 日程: 2026年5月25日

会議の内容からIssueを作って実装するまでを、Work IQ CLIとGitHub Copilot CLIでつなぐ活用例を紹介しました。

## 6月

### 【受賞】Microsoft MVP（Microsoft Foundry）

6月1日付で、Microsoft MVPを受賞しました。🙌  
推薦していただいた さけみさん（[@\_skmkzyk](https://x.com/_skmkzyk)）、大感謝です！！！

### 【ブログ】ワークフロー型のAIエージェント活用～新規事業AI企画室やってみた～

https://zenn.dev/nomhiro/articles/ms-agent-hackathon-2026-newbiz-agent

Microsoft Agent Hackathonに応募した作品です。新規事業の「何を作るか」を決めるところを、調査はエージェント、判断は人、という分担で進めるシステムを作りました。

### 【ブログ】OSSの「AI社員だけの会社」OneManCompany を動かしてみる ~Microsoft Foundry のモデルで~

https://zenn.dev/nomhiro/articles/omc-azure-foundry

AI社員が役割分担して働くOSSを、Microsoft Foundryにデプロイしたモデルで動かしました。

### 【ブログ】GAしたGitHub Copilot Appを触ってみた　～Issueから実装・PR・マージまでをエージェントに任せる～

https://zenn.dev/nomhiro/articles/poc-develop-use-github-copilot-app

GAしたばかりのGitHub Copilot appで、Issueからマージまでの流れをひと通り試しました。

### 【登壇】GitHub Copilot App を触ってみた ～エディタを出て"エージェントの司令塔"へ～

https://gh-cug.connpass.com/event/392702/

- イベント: Microsoft Build 2026 recap GitHub Edition at 大阪
- 日程: 2026年6月19日

複数のエージェントを並列で動かすときの画面の見方や、Canvasの使いどころを、デモを交えて紹介しました。

## 7月

### 【登壇】Microsoft Build 2026 AI関連の注目まとめ！

https://75az.connpass.com/event/393462/
https://www.docswell.com/s/shirokuma/5N77W2-2026-07-04-Build-Update-AI

- イベント: #75azu（なごあずの集い#9）
- 日程: 2026年7月4日

Microsoft Build 2026の発表から、Microsoft IQやFoundry Agent Service、Azure FunctionsなどのAI関連をまとめてお話ししました。

### 【登壇】製造業領域でのAI活用から見た、活用の罠と成功に導く実践知

https://aidevday.com/sessions/hiroki-nomura

- イベント: AI Dev Day 2026
- 日程: 2026年7月24日

PoCのあと本番で使われない、というつまずきの原因は技術ではなく「進め方」にある、という話と、Microsoft系のエージェント開発サービスの使い分けをお話ししました。

## 8月

### 【ブログ】エージェントに記憶を持たせる。Foundry Agent Service の Memory を試してみた（マネージド編）

https://zenn.dev/nomhiro/articles/foundry-agent-memory-poc

### 【ブログ】Agent Memory Toolkit で Cosmos DB にエージェントの記憶を持たせる（セルフマネージド編）

https://zenn.dev/nomhiro/articles/cosmosdb-agent-memory-toolkit-poc

エージェントの長期記憶を、Microsoftに管理してもらう方法と、自分のCosmos DBに持つ方法の2本に分けて検証しました。どちらを選ぶかは、機能ではなく要件で決めるのがよい、という結論です。

## 9月

### 【登壇】ピアノ練習をサポートするAIくんを作ってみた

https://jazug.connpass.com/event/400263/
https://www.docswell.com/s/shirokuma/527YMG-piano-support-app

- イベント: 第5回 JAZUG Shizuoka
- 日程: 2026年9月12日

ピアノの録音を楽譜と照らし合わせて、小節ごとの弱点と練習メニューを出すツールの仕組みを紹介しました。

### 【登壇】製造業現場での AI 活用のリアル。ハマる罠とうまくいく実践知

https://sukiyanenazure.connpass.com/event/403967/
https://www.docswell.com/s/shirokuma/Z8NQ8W-20260924-sukiyanen-azure-ai-knowhow

- イベント: すきやねん Azure!! #42
- 日程: 2026年9月25日

製造業でAIを導入するときに起こりがちな失敗と、業務フローの設計、評価、運用の進め方をお話ししました。

## 10月

### 【ブログ】MSのDecisionモデル Microsoft-Decision-1 をFoundryで動かして、業務資料の分類してみたよ。

https://zenn.dev/nomhiro/articles/microsoft-decision-1-vs-jev-openai

文章を生成せずに選択肢ごとの確率だけを返すモデルを、Jev、OpenAIと日本語の業務文書で比べました。

### 【ブログ】Microsoft Copilot Harness が Foundry にきた！ハーネスって何？何が嬉しいの？

https://zenn.dev/nomhiro/articles/microsoft-copilot-harness-foundry

### 【ブログ】FoundryのCopilot Harnessを動かして、ハーネスなしと比べてみた

https://zenn.dev/nomhiro/articles/microsoft-copilot-harness-foundry-try

10月28日に発表されたMicrosoft Copilot Harnessを、解説編と試してみた編の2本にまとめました。

### 【登壇】AI時代に人がすべきは評価器づくり！　MicrosoftFoundryの評価機能を総まとめします。

https://yonayona.connpass.com/event/406376/
https://www.docswell.com/s/shirokuma/56NDXL-eval-microsoft-foundry-poc-rentacar

- イベント: YonaYona Fabric & AI Night
- 日程: 2026年10月9日

Foundryの評価機能と、業務のルールを評価器に落とし込む考え方をお話ししました。

### 【登壇】GitHub Copilot app の概要

https://75az.connpass.com/event/408857/
https://www.docswell.com/s/shirokuma/KPR361-github-copilot-app-overview

- イベント: GitHub Dev Days Nagoya, Japan
- 日程: 2026年10月10日

ハンズオンの前に、GitHub Copilot appの概要を紹介しました。

### 【登壇】GitHub Copilot appで進める Microsoft Foundryエージェントの設計とデプロイ ― Canvas活用ネタ！

https://nandemo.connpass.com/event/409142/
https://www.docswell.com/s/shirokuma/5Y8R1P-nanncopa-githubcopilotapp-workflow

- イベント: なんでもCopilot #104
- 日程: 2026年10月14日

自作のCanvasで人とAIの分担を整理して、Foundryへのデプロイまでつなげる流れを紹介しました。

### 【登壇】最近流行ってるDecisionモデルってなーに？ Microsoft-Decision-1を動かして、JevとOpenAIと日本語で比べてみた

https://75az.connpass.com/event/405700/
https://www.docswell.com/s/shirokuma/5Q2JEW-what-is-microsoft-decision-1-model

- イベント: #75azu（なごあずの集い#10）
- 日程: 2026年10月17日

ブログで書いた3つのモデルの比較を、Decisionモデルの仕組みから順にお話ししました。

## 11月

### 【登壇】製造業現場でのAI活用から見た、ハマる罠と実践知

https://kinto-technologies.connpass.com/event/409447/

- イベント: 現場を動かすAIエージェント #2
- 日程: 2026年11月4日

KINTOテクノロジーズが福岡で開催したイベントです。7月と9月にお話しした製造業でのAI活用の内容を、福岡の皆さんにも紹介しました。

### 【ブログ】圏外の建設現場で一日中聞いてくれる「現場手帳」　～ローカルLLMとクラウドAIのハイブリッド構成～

https://zenn.dev/nomhiro/articles/genba-notebook-hybrid-llm

建設業の方に話を聞きながら立てたアイデアです。昨年末に取り組んでいたローカルとクラウドのハイブリッド構成を、圏外の現場に当てはめて考えました。

## 12月

### 【登壇】Microsoft Ignite Recap & パネルディスカッション

https://lycorptech-jp.connpass.com/event/411016/

- イベント: 【大阪】GitHub Universe & Microsoft Ignite 2026 Recap！
- 日程: 2026年12月1日

Microsoft Igniteの発表を振り返るパネルディスカッションに参加しました。

### 【ブログ】中欧旅行をAIで計画して、旅先からもスマホでしおりを直した話（ブダペスト・ウィーン・プラハ）

https://zenn.dev/nomhiro/articles/central-europe-trip-ai

11月に妻と行った中欧旅行の話です。準備から旅行中まで、家族でAIを使いました。

### 【ブログ】GitHub Copilot AppのカスタムCanvasで、人とAIの業務分担からエージェントを設計する

https://zenn.dev/nomhiro/articles/copilot-app-canvas-foundry-workflow

なんでもCopilotで紹介した自作Canvasの作りを解説しました。拡張のコードも公開しています。

### 【ブログ】40台のクルマがあなたを指名します！　～Microsoft-Decision-1.1とLLMのハイブリッドで～

https://zenn.dev/nomhiro/articles/kuruma-draft-decision-llm-hybrid

合うクルマと買い方を提案するお遊びツールです。判断モデルで全員を採点して、確率が低いときだけLLMに聞く構成にしました。

### 【ブログ】AIの書いたコードを「証明」させる！ pdd-kitをGitHub Copilotで試してみた

https://zenn.dev/nomhiro/articles/pdd-kit-proof-driven-development

AIの書いたコードを数学の証明器で検査するツールキットを動かして、「〇〇駆動開発」の違いも整理しました。

### 【ブログ】「来年まで持ちますか？」に、車検の記録2,500万件で答えるアプリを Microsoft Fabric で作ってみた

https://zenn.dev/nomhiro/articles/fabric-inspection-outlook

知人の困りごとをもとに、どういうデータがあれば何ができるのかを調べて、Fabricでアプリにしました。

### 【登壇】旅行のために家族でAIをフル活用してみた

https://75az.connpass.com/event/414055/

- イベント: #75azu（なごあずの集い#11）
- 日程: 2026年12月12日

中欧旅行のブログの内容を、なごあずでお話ししました。

### 【登壇】Microsoft-Decision-1.1とLLMを使ったクルマ提案アプリ

https://fablab-nagoya.connpass.com/event/412984/
https://www.docswell.com/s/shirokuma/59NJG1-2026-12-20-MS-Decision-1-1-LLM-car-proposal-app

- イベント: FabLab Nagoya 忘年会 2026
- 日程: 2026年12月20日

ブログにも書いた「クルマドラフト会議」を、忘年会のLTで紹介しました。

---

# コミュニティの運営

登壇のほかに、運営側でもコミュニティに関わりました。

## なごあず（JAZUG 名古屋支部）

https://75az.connpass.com/

名古屋でMicrosoft Azureを楽しむコミュニティです。運営メンバーとして、今年は次の5回を開催しました。

- 3月14日: なごあずの集い#8
- 7月4日: なごあずの集い#9
- 10月10日: GitHub Dev Days Nagoya, Japan
- 10月17日: なごあずの集い#10
- 12月12日: なごあずの集い#11

来年は2月に1回の開催頻度を目指して（たぶん）、懇親会しましょう！w

## GitHub Copilot User Group Japan（Gh-CUG）

https://gh-cug.connpass.com/

5月に始まったオンラインイベント「ゆるよな Gh-CUG」の運営をお手伝いしています。12月に大阪で開催したGitHub UniverseとMicrosoft IgniteのRecapは、LINEヤフーさんとGh-CUGの共催でした。

## 名古屋LLM MeetUp

https://kinto-technologies.connpass.com/event/402252/

「製造業でも生成AI活用したい！」をテーマに、KINTOテクノロジーズが主催しているイベントです。

---

# 来年の抱負

## １．モノづくりの実験

組み込み制御とローカルのLLMモデルを使った、モノづくりの実験をしていきます。  
3Dプリンターもあるし、M5Stack CoreS3 もあるし、Raspberry Piもあるし、、、　自作する！！！　  
あとクルマとの連携とかもね、してみたいよね。OBD Connectorは買いました！届くの楽しみ！

## ２．特定業界での価値創出

自動車や建設など、特定の業界で、ITやAIを使った価値創出をもりもりやります！！！

## ３．ブログと登壇

もちろん来年も続けます。  
AIのおかげで知識が一般化したこともあり、技術の解説だけというよりも、実験過程のノウハウとかどこで活用できる技術なのか？などを中心にOutputしたいなぁと思ったりしてます。
引き続き「その技術をどういうユースケースで使えそうなのか？」を模索していきたいので、そういう現場に足を運んで実務利用をどしどし経験していきたいです。

## ４．名古屋のコミュニティ

名古屋のコミュニティ活動も引き続き！なごあずはもちろん、3月27日には「なんでもCopilot in 名古屋」もあります！

https://nandemo.connpass.com/event/410270/

コミュニティでお会いする皆様からは、私自身の興味だけでは知りえない情報とか技術、皆さんの実験結果などたくさん聞けるので、いつも刺激を受けてます！  
引き続き仲良くしてくださいっっ！

---

# まとめ

楽しみながらエンジニアとして仕事をしていくためにも、2027年は趣味と仕事の境界線のような領域を増やしていきたいなーと。

皆さま、2026年も大変お世話になりました。2027年もどうぞよろしくお願いいたします！
