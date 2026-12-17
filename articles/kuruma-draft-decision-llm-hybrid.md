---
title: "40台のクルマがあなたを指名します！　～Microsoft-Decision-1.1とLLMのハイブリッドで～"
emoji: "🚙"
type: "tech"
topics: ["azure", "microsoftfoundry", "llm", "cloudflareworkers", "typescript"]
published: true
---

# はじめに

![40台のクルマが旗を上げて、スマホを持った人を指名しようとしているイラスト](/images/kuruma-draft-decision-llm-hybrid/hero.jpg)

Microsoft-Decision-1.1とLLMを組み合わせて、合うクルマと買い方を提案するお遊びツール「クルマドラフト会議」を作って遊んでました（笑）
40台のクルマがあなたの話を聞いて、指名してきます！
ふつうは人がクルマを選ぶものですが、このツールではクルマがあなたを選びますw

https://kuruma-draft.nomhiro1204.workers.dev

技術的な観点として、この記事では、作ったものと、Decision-1.1とLLMの組み合わせ方を紹介します。

:::message alert
本記事の内容は **2026年12月17日時点** の情報に基づいています。精度の「正解」はgpt-6.2-solやClaudeが選んだもので、実在の利用者の答えではありません。
また、クルマの情報や、買い方の情報もあくまでサンプルです。
:::

Decisionモデルの基本（`noul`や`choice`）は、前の記事に書きました。
ちなみに、今回使ったのは、2026年11月17日に一般提供が発表されたバージョン1.1です！！

https://zenn.dev/nomhiro/articles/microsoft-decision-1-vs-jev-openai
https://commandline.microsoft.com/microsoft-decision-model-ga/

---

# 作ったもの

質問は10問で、ボタンを押して答えます。自分の言葉で書いてもOKです。答えるたびに40台が相性の順に並び替わります。（早くて安い判断モデルならでは！）
ナンバープレートの数字が相性で、「95-06」なら95.06%です。

![質問に答えると、40台が相性の順に並び替わる画面](/images/kuruma-draft-decision-llm-hybrid/ui-ask.png)

「ドラフトを始める」を押すと、1台があなたを指名します。口説き文句と、おすすめの買い方が出ます。

![指名したクルマと口説き文句、買い方が出る結果画面](/images/kuruma-draft-decision-llm-hybrid/ui-result.png =480x)

友だちと部屋を作って遊ぶこともできます。参加者それぞれが答えると、40台が友だちを取り合う指名会議の中継が始まります。

![グループ版の中継。クルマが別の人を指名する場面](/images/kuruma-draft-decision-llm-hybrid/group-crush.png =360x)

---

# 組み合わせ方

![あなたの話から、Decision-1.1の採点、コードの絞り込み、必要ならsol、発表、lunaの口説き文句までの流れ](/images/kuruma-draft-decision-llm-hybrid/fig-flow.png)

| 仕事 | 担当 |
| --- | --- |
| 40台の採点、自由入力の読み取り、文章の検品 | Decision-1.1 |
| 高さ・定員・予算の条件、金額の計算、グループ版の取り合い | コード |
| 票が割れたときの読み比べ | gpt-6.2-sol |
| 口説き文句を書く | gpt-6-luna |

選ぶ・読み取る・見分ける仕事はDecision-1.1、間違えてはいけない条件はコード、文章を書く仕事と僅差の判断はLLMに任せています。全体はCloudflare Workersで動かしています。

---

# 中身の解説

## 40台を1回の呼び出しで採点する

Decision-1.1は、1つの`state`に複数の質問をまとめて投げられます。1台ずつ合うかを聞く`noul`を40問、40台から1台を選ぶ`choice`、自由入力からの条件の読み取りなど、最大67問を1回で聞いています。約11,400トークンで0.46秒でした。

![1つのstateに、noul 40問、choice 3問、読み取りなどを入れて1回で送る図](/images/kuruma-draft-decision-llm-hybrid/fig-batch.png)

```ts
// 説明用に短くしています
const questions: Record<string, Question> = {};
for (const car of CARS) {
  questions[`fit_${car.id}`] = { type: "noul", instructions: `本人の用途と条件に、このクルマは合うか？ ${car.name}: ${car.trait}` };
}
for (let k = 0; k < 3; k++) {
  questions[`pick${k}`] = { type: "choice", instructions: "本人の条件を守り、ふだんの使い方に最も合うクルマは？", criteria: shuffledCriteria(CARS, k) };
}
const { answers } = await decide(config, state, questions);
```

`noul`は1台ずつの点数なので画面の相性に使い、`choice`は1位を決めるのに使います。並べるときは、`noul`を0.35、`choice`を0.65の重みで混ぜています。

## choiceは並びを変えて3回聞く

`choice`は、選択肢の並びで答えが変わります。キー名を付け替えて並びを変えると、40件中43%で1位が入れ替わりました。

そこで、並びを変えた3通りを同じ呼び出しに入れて、確率を平均しています。精度を測るときの正解は、solが選んだ車です。

![並びの違う3問の確率を平均して1位を決める図。正解との一致は86%から90%、並びを変えても同じ1位は62%から77%](/images/kuruma-draft-decision-llm-hybrid/fig-shuffle.png)

## 条件はコードで外す

「機械式駐車場で高さ1550mmまで」のような条件は、`choice`だけだと45件中4件で破られました。条件を読み取るのはDecision-1.1、合わないクルマを外すのはコードにすると、違反は0件になりました。

![Decision-1.1が「高さ1550mmまで」を読み取り、コードが全高を比べて背の高い車を外す図](/images/kuruma-draft-decision-llm-hybrid/fig-gate.png)

## 票が割れたときだけsolに聞く

`choice`の1位の確率が0.5未満なら、票が割れたとみなして、上位5台をgpt-6.2-solに渡して選んでもらいます。

![4つの構成の一致、時間、費用の比較。割れたときだけsolに聞くと91.1%、1.52秒、1,000回で1.07ドル](/images/kuruma-draft-decision-llm-hybrid/fig-cost.png)

最初の版で測った結果です。solだけに任せたときとの差は45件中1件で、費用は1,000回で11.18ドルから1.07ドルになりました。安いlunaに聞いても一致は増えず、時間だけが延びました。

## 口説き文句はDecisionが検品する

lunaが書いた口説き文句は、そのまま出さずに検品します。数字はコードで、無礼な言い方、契約の催促、話していないことの捏造は、Decision-1.1の`noul`で見ます。かかるのは約0.2秒です。

![lunaが書いた文を、コードとDecision-1.1が検品し、合格なら表示、不合格なら書き直す図](/images/kuruma-draft-decision-llm-hybrid/fig-check.png)

捏造を見つけるのは難しく、上の結果画面でも、本人は「週末は少年野球の送迎」と書いたのに、口説き文句は「毎日の送り迎え」と言っています。

## 発表を先に、文章をあとに

クルマと買い方が決まった時点で発表し、口説き文句はあとから届けます。

![発表は0.6〜2.2秒、口説き文句は中央値8.0秒で届く時間軸](/images/kuruma-draft-decision-llm-hybrid/fig-timeline.png)

1分あたりのトークン数の上限は、同じモデルを2つにデプロイして、答えるたびの採点用と指名用に分けています。採点で枠を使い切っても、指名が止まりません。

## グループ版の取り合いはコードで決める

グループ版では、誰がどのクルマに行くかをコードで決めます！

![1位の車を出し、車が相性のいちばん高い人を指名し、重なったら抽選する図。自分の1位に行けた人は43%から78%、抽選になった人は83%から9%](/images/kuruma-draft-decision-llm-hybrid/fig-group.png)

結果は締め切ったときにサーバーで1回だけ計算して保存し、各スマホはそれを中継として再生します。全員が同じ結果を見られて、ほかの人の相性の一覧はスマホに届きません。口説き文句は、指名が決まってから書きます。決まったクルマが、本人の1位とは限らないからです。

---

# まとめ

- Decision-1.1で全員を採点し、確率が低いときだけ賢いLLMに聞くと、精度を保ったまま費用を約10分の1にできました
- 条件はコード、文章はLLM、その検品はDecision-1.1と分けると、速くて安全です
- 遊びのルールもコードにしておくと、評価用のデータで先に試せます

https://kuruma-draft.nomhiro1204.workers.dev
