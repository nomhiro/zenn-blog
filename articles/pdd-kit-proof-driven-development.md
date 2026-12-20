---
title: "AIの書いたコードを「証明」させる！ pdd-kitをGitHub Copilotで試してみた"
emoji: "🔐"
type: "tech"
topics: ["githubcopilot", "ai", "formalverification", "lean", "typescript"]
published: true
---

# はじめに

![AIエージェントが書いたコードに、数学の証明器が合格スタンプを押しているイラスト](/images/pdd-kit-proof-driven-development/hero.png)

AIコーディングエージェント向けの「〇〇駆動開発」が増えていますよね。
今回は Microsoft Research と GitHub Next の **pdd-kit**（AIの書いたコードを数学の証明器で検査するツールキット）を GitHub Copilot CLI で動かしてみました！

:::message alert
本記事の内容は **2026年12月20日時点** の情報に基づいています。pdd-kit は研究プロトタイプで変化が速いです。
:::

ちなみに PDD は今回の Proof-Driven Development のほかに、`promptdriven/pdd`（Prompt-Driven Development）や Thoughtworks の SPDD もあって難しいので、改めて開発手法の整理もしてみました。

---

# 🗺️ AIエージェントの開発手法をざっくり整理

頭がごちゃっとするので、「**何を真実の源にするか**」「**何をもって完了とするか**」の2軸で整理してみました（公式分類ではなく個人的な整理です）。

![人間の目視から、仕様書レビュー、テスト、自動ループ、証明器へと機械の判定が厳しくなっていく整理図](/images/pdd-kit-proof-driven-development/fig-methods.png)

| 手法 | 真実の源 | 完了の判定 |
| --- | --- | --- |
| vibe coding | その場の会話 | 人間の目視 |
| SDD（spec-kit / Kiro など） | Markdown 仕様書 | 仕様との照合 |
| TDD / BDD | テスト・受け入れ条件 | テスト合格（例の範囲） |
| Property-based testing | 性質と入力範囲 | 生成入力で反例なし |
| Ralph / Codex Goals / Harness | `specs/*`・目標・`docs/` | 検査コマンド・CI・証拠 |
| PDD（pdd-kit） | 形式仕様（論理式） | 証明器合格＋別系統の反証失敗 |

下に行くほど、完了判定が人間の目視から機械の判定に寄ります。

自分の作業を確かめる手段がないと、「終わった」と言っても終わっていない、ってことですね。

Kleppmann は2025年12月のブログで、こう書いています。

> It doesn't matter if they hallucinate nonsense, because the proof checker will reject any invalid proof and force the AI agent to retry.

> As the verification process itself becomes automated, the challenge will move to correctly defining the specification

https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html

LLM がデタラメな証明を書いても証明検査器が弾くので、リトライすれば済みます。残る課題は仕様を正しく決めること、ってことですね。

仕様で同じキーワードを逆の意味で2回定義していて、1か月気づかなかったと。自然言語の仕様って見落としがちなんですよねー。

PDD は「**SDD の仕様を機械可読にして、TDD の例を全入力に一般化したもの**」と見るとスッキリすると思います。

## どれか1つを選ぶものではない

表の手法はどれか1つを選ぶものではなく、プロダクトや開発スタイルに合わせて組み合わせて使います。担当している層が違うからです。

- SDD は「何を真実の源にするか」
- TDD・BDD・Property-based testing は「何で完了を判定するか」
- Ralph ループや Codex Goals は「エージェントをどう回し続けるか」
- PDD は「重要な箇所を証明で固める」

実際、Ralph ループはテストや型などの検査がないと回らないので、TDD などと組み合わせる前提です。Huntley はこの検査をバックプレッシャーと呼んでいます。

> Anything can be wired in as back pressure to reject invalid code generation.

https://ghuntley.com/ralph/

選ぶときの基準は手法名より、「**誰が何を承認し、何を自動で検査し、何が保証されないまま残るか**」を決めることですね。

---

# 🔐 pdd-kitってなに？

pdd-kit は Microsoft Research と GitHub Next の研究プロトタイプ（MIT）で、使ったのは 0.0.12（2026年12月19日）です。

https://github.com/githubnext/pdd-kit

README の送料の例がわかりやすいです。

> Suppose your store offers free shipping on orders of \$50 or more. Tests at \$49.99 and \$50.01 both pass, but your code still charges shipping at exactly \$50.

テストは抜き打ち検査なので、ちょうど `$50.00` のバグ（`>` と `>=`）を見逃します。証明なら、仕様が許す全入力で正しいことを示せます。

人間の仕事についても、README ははっきり書いています。

> Your job is to make sure the spec captures what you want your code to do. In fact, this is your only job with PDD Kit, and PDD Kit gives you lots of help with it.

AIは形式言語の話はせず、具体例と選択肢ごとの結果を平易に聞いてくれます。

ただ、スカスカの仕様でも証明は通ってしまいます。

https://github.com/githubnext/pdd-kit/blob/main/packages/core/docs/spec-quality.md

なので、仕様の品質検査にかなり力を入れています。

![pdd-planで意図確認と別系統2体のレビュー、人間がProve the planと指示してpdd-proveで実装と敵対検証、pdd-shipでCIに乗せる流れ](/images/pdd-kit-proof-driven-development/fig-flow.png)

全体の流れは次の3段階です。`pdd-plan` のあと、人間が「`Prove the plan.`」と明示してから証明に進みます。

- `pdd-plan` で意図確定と仕様作成を行い、別系統2体で最大5回レビューする
- `pdd-prove` で実装と証明を進める（`assume`/`sorry` は禁止で、別系統2体の敵対者が最大10回反例を探す）
- `pdd-ship` で CI と trust gate を整える

途中で使う **SPOT**（Small Proof-Oriented Tests）は、Microsoft Research の Nik Swamy と Shuvendu Lahiri の手法です。

小さい具体例で「仕様だけから結果が導けるか」を証明して、仕様が弱すぎるのを見つけます。ただしその限界もあるよ、と書かれています。

> SPOTs are not absolute or foolproof: they are small, and may not cover all the aspects of a specification, so they can miss some gaps.

https://risemsr.github.io/blog/2026-04-16-spotting-specs/

対応している言語と検証ツールは次のとおりです（Python・Go は対象外です）。

- Lean（Lean）
- Rust（Verus）
- TypeScript（LemmaScript で Lean 変換）
- C・C#（Pulse）
- プロトコル（TLA+）

証明外の信頼箇所には `// TRUSTED: <理由>` を付けます。報告は **Proven** / **Tested** / **Trusted** / **Not applicable** の4種類で出ます。

---

# 🧪 GitHub Copilot CLIで動かしてみた

pdd-kit は10種のエージェントに対応しています。今回は Windows、GitHub Copilot CLI 1.0.129、pdd-kit 0.0.12、メインモデル Claude Sonnet 5.5、TypeScript（LemmaScript）で試しました。

Node.js 24.20 以上と公式インストーラーを入れたあと、Copilot CLI に組み込みます（中身はプラグインの marketplace 追加と install）。

```bash
pdd-kit setup --agents copilot --status-line no
```

題材は、わざと `>` にしたバグ入りの送料関数です。既存テストは `4999 -> 500` と `5001 -> 0` の2件だけで、どちらも通ります。

```ts
// Returns the shipping fee in cents for an order subtotal in cents.
// Business rule: orders of $50.00 or more ship free; otherwise shipping is $5.00.
export function shippingFee(subtotalCents: number): number {
  if (subtotalCents > 5000) {
    return 0;
  }
  return 500;
}
```

`copilot -p "<依頼>" --model claude-sonnet-5.5 --allow-all --no-ask-user`（2回目以降は `--resume`）で3回依頼しました。

![1回目3.4分でバグとテストの穴を指摘して質問、2回目11.3分でGPT-6.2 SolとGemini 4 Neonが3ラウンド承認するもパーマリンク不足で停止、3回目20.6分で修正と証明に成功し合計約35分・301 AIU](/images/pdd-kit-proof-driven-development/fig-demo.png)

### 1回目: 計画（3.4分）

「証明を計画して、まだ証明しないで」と依頼しました。`pdd-plan` が動き、次の点を確認して止まりました。

- 5000セントで500になるバグと、既存テストの穴を指摘
- 「ちょうど$50を無料にするか」「負数・小数・NaNの扱い」を質問

### 2回目: レビュー（11.3分）

「ちょうど$50は無料、非負の整数セントだけ前提。レビューして証明して」と返しました。

- 別系統の **GPT-6.2 Sol** と **Gemini 4 Neon** がサブエージェントで起動
- 行リンクのずれや「LemmaScript 変換への信頼が TCB に未記載」と指摘され、第3ラウンドで2体とも承認
- GitHub remote がなくパーマリンク検査で停止

URL をでっち上げず、「remote を足すか免除するか」を聞いてきたのはえらいなと思いました。

### 3回目: 実装と証明（20.6分）

免除を伝えて証明させると、`>` を `>=` に直して証明に成功しました！

- 敵対者2体（GPT と Gemini）も `ensures false` や元の `>` が落ちることを確認し、破れず
- 途中で trust gate が `Number.isSafeInteger` を弾き、前提を「0以上 `2^53 - 1` 以下」に書き換え
- 「最初のレビュアーは見ていない変更（敵対者は確認済み）」と Copilot 自身が報告
- 免除のため `Status: draft` のままで、`claimcheck` は Windows で `/bin/sh` を要求して未実施

最終的なコードです（Lean 側では `subtotalCents` は `Int` で、小数を除く前提は LemmaScript 変換を信頼しています）。

```ts
//@ requires subtotalCents >= 0 && subtotalCents <= 9007199254740991
// Orders of $50.00 (5000 cents) or more ship free.
//@ ensures subtotalCents >= 5000 ==> \result === 0
// Orders under $50.00 pay $5.00 shipping.
//@ ensures subtotalCents < 5000 ==> \result === 500
export function shippingFee(subtotalCents: number): number {
  if (subtotalCents >= 5000) {
    return 0;
  }
  return 500;
}
```

自分でも手元で再確認しました。

- `lake build` は成功
- `pdd-kit tool lemmascript trust` は `proven shippingFee` / `trust account: justified`
- `node --test` は6件すべて成功
- 本体を `>` に戻すか `//@ ensures false` を足すと証明が落ちることも確認

合計は**約35分**（累計**約301 AIU**）でした。Lean 環境は導入済みだったので、初回はもっとかかるはずです。

GitHub Copilot なら GPT や Gemini 、Claude のモデルををサブエージェントに指定できるので、別会社の監査法人を2社呼ぶように「別系統2体」を満たせます。ここは Copilot と相性がいい点だと思います。

---

# 💭 使ってみた感想

- 関数1つで35分かかるので全部に使うものではなく、金額・権限・上限・プロトコルなど「仕様が短く言えて、間違えると痛い」箇所向けかも？
- 意図確認やパーマリンク不足でちゃんと止まり、未実施や前提の変更も正直に報告してくれるのは安心感（信頼感？）がある
- Windows の `/bin/sh` 周りなど粗さはありますが、結局人間の仕事は「仕様が意図どおりか」を見ることなんだなと思いますね

---

# まとめ

- PDD は SDD の仕様を機械可読にして、TDD の例を全入力に一般化したアプローチとして見ると整理しやすいです
- GitHub Copilot CLI なら GPT や Gemini をサブエージェントに指定でき、pdd-kit の「別系統2体レビュー」をそのまま満たせました
- 関数1つに約35分・約301 AIU かかりましたが、バグを戻すとビルドが落ちる証明まで到達できました