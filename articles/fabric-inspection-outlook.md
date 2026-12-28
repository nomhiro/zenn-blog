---
title: "「来年まで持ちますか？」に、車検の記録2,500万件で答えるアプリを Microsoft Fabric で作ってみた"
emoji: "🚚"
type: "tech"
topics: ["microsoftfabric", "fabric", "duckdb", "react", "opendata"]
published: true
---

![](/images/fabric-inspection-outlook/thumbnail.png)

# はじめに

知人からこれに近い困りごとを聞いたので、どういうデータがあれば何ができるのかを調べて、Microsoft Fabric でアプリを作ってみました。

題材は、車の点検で「まだ使えますが、そろそろ交換したほうがいいかも」と言われる箇所です。今日替えるか、来年まで様子を見るかを聞かれても、判断の材料が無いとなかなか決められないですよね。。わたしもクルマを持ってますが、点検や車検で交換をおすすめされても、まだ走れるなら「まだ交換しなくて大丈夫です」といいがち。

そこで、同じ箇所に同じ注意がついた車が、約1年後にどうなっていたのかを、過去のデータから分析するアプリを試しました。

モチベーションはFabricを使ってみたかったから。。。です。

:::message
本記事の内容は **2026年12月27日時点** の情報に基づいています。
:::

---

# どういうデータがあるから成り立つの？

![](/images/fabric-inspection-outlook/fig-data.png)

必要なのは、次のような記録です。

| 記録 | 何に使うか |
| --- | --- |
| 同じ車だと分かる番号 | 今年の検査と、翌年の検査をつなぐ |
| 検査した日 | 約1年後の検査を選ぶ |
| 箇所ごとの結果 | 注意がついた箇所が、次にどうなったかを見る |
| 車体の形、メーカー、車種、最初に登録された年月 | 自分の車に近い車だけで数える |

合格か不合格かだけでなく、「まだ使えるけど注意」が箇所ごとに残っているのがポイントですね。この記録があると、注意がついたあとにどうなったかを追えます。

:::message alert
**使ったデータについて**

- オランダの車両登録機関 RDW が公開している、オランダの車検記録です（ライセンスは CC0）。日本の車検の記録ではありません。
- 期間は2023年12月から2026年12月24日までで、検査は約2,500万件です。
- この記事に出てくる台数は、オランダで検査を受けた車を、オランダの検査の基準で判定した結果から数えたものです。
- 溝の深さなどの測定値と、部品を交換したかどうかは、このデータに入っていません。
- 画面に出てくる点検整備記録簿は、私が作った架空の見本です。
:::

---

# 作ったもの

整備工場や販売店の受付で、お客さんと一緒に見る画面です。

Fabric でデータを検索するところと、アプリを操作するところを動画にしました（1分49秒、音声なし）。

https://www.youtube.com/watch?v=94wtDp_bUAw

![](/images/fabric-inspection-outlook/scene.png)

## 点検の記録を読み込む

まず、点検の記録を読み込みます。PDF の記録簿と CSV に対応しています。次の画像は、見本として作った架空の記録簿です。

![](/images/fabric-inspection-outlook/sheet.png)
*見本の点検整備記録簿*

読み込むと、車、注意がついた箇所、今日の測定値、前回の結果が画面に入ります。記録に書かれていない項目は空けたままにして、上の枠に「分かれば選んでください」と出します。あとは違うところだけ直せば OK です。

見本の日野のように、オランダの記録に無いメーカーのトラックには、すべてのメーカーを合わせた数字を使います。

![](/images/fabric-inspection-outlook/app-loaded.png)
*記録簿を読み込んだところ。3か所に注意がついています*

記録のファイルはブラウザの中だけで読み、サーバーには送りません。

## お客さんに見せる

「お客さんに見せる」を押すと、こんな感じの画面になります。ボールジョイントは、前輪の向きを変えるときに動くつなぎ目の部品です。すり減ると、がた（すき間によるぐらつき）が出ます。

![](/images/fabric-inspection-outlook/app-show-dump.png)
*前回も今回もボールジョイントに注意がついたダンプの、約1年後*

赤が「車検に通らない状態」、黄色が「注意のまま」、灰色が「注意が消えた」です。「車検に通らない状態」は、次の検査で、その箇所に基準を満たさないという指摘がついたことを指します。灰色には、部品を交換した車も入っています。なので赤の台数は、替えずに乗り続けた場合より少なめに出ているかもしれないですね。

乗用車は、メーカーと車種で選べます。

![](/images/fabric-inspection-outlook/app-show-car.png)
*前回はボールジョイントが不合格で、今回は注意がついた日産 QASHQAI（日本ではデュアリスの名前で売られていた車）*

右側のおすすめは、次の順で決めています。

| 条件 | 画面に出すこと |
| --- | --- |
| 測定値が使える限度を超えている | 100台の絵は出さず、交換が必要だと伝える |
| 測定値が限度に近い | 今日の交換をすすめる |
| 100台中20台以上が車検に通らない状態になる | 今日の交換をすすめる |
| どれにも当てはまらない | 今日は替えずに、次の点検で確かめるよう伝える |

20台という目安は、お店ごとに画面で変えられます。上の QASHQAI は、がたが0.5mm以下で、限度の1.0mmまでは余裕があります。それでも、100台中41台が車検に通らない状態になっていたので、今日の交換をすすめています。

---

# 使ったデータの詳細

日本の公開データも探しました。不具合の件数などをまとめた統計は見つかりましたが、車1台ごとに検査の結果を追えるデータは、私が探した範囲では見つけられませんでした。

https://renrakuda.mlit.go.jp/renrakuda/common/data/r6-defects.pdf

そこで使ったのが、オランダの RDW のオープンデータです。検査も指摘も車1台ごとに公開されていて、「まだ使えるけど注意」も箇所ごとのコードで記録されています。

| データ | 中身 | 件数 |
| --- | --- | --- |
| 検査 | いつ、どの車が検査を受けたか | 約2,499万件 |
| 指摘 | その検査で見つかった不具合と注意 | 約2,465万件 |
| 車両 | メーカー、車種、車体の形、最初に登録された日 | 約1,387万台 |
| 不具合のコード表 | コードと説明文の対応 | - |

https://opendata.rdw.nl/d/sgfe-77wx
https://opendata.rdw.nl/d/a34c-vvps
https://opendata.rdw.nl/d/m9d7-ebf2
https://opendata.rdw.nl/d/hx2c-gt7k

---

# Fabric での構成

全体はこんな感じです。

![](/images/fabric-inspection-outlook/fig-arch.png)

Fabric は、データの取り込み、保存、集計、アプリの公開までを1か所でできる Microsoft のサービスです。今回のアプリで都合がよかったのは、次の3つです。

まず、**毎日の実行もサインインもアプリの公開も同じ場所で済みます**。新しい検査は毎日増えますが、取り込みから画面に出るまでをひと続きで動かせます。

それから、**集計した表をそのままアプリから読めます**。レイクハウスは、ファイルと表をまとめて置ける保存場所です。ここに保存した表は、SQL 分析エンドポイントという読み取り専用の窓口から SQL で読めます。アプリ用に別のデータベースを立てて、集計結果をコピーしなくていいんです。

あとは、**記録をためながら使えます**。取得した時点で公開元にあったのは、2023年12月からのほぼ3年分でした。レイクハウスにためておけば、古い月が公開元から無くなっても手元に残り、集計にもそのまま使えます。

https://learn.microsoft.com/ja-jp/fabric/data-engineering/lakehouse-sql-analytics-endpoint?wt.mc_id=MVP_507439
https://learn.microsoft.com/ja-jp/fabric/apps/overview?wt.mc_id=MVP_507439

---

# 作り方

さて、ここからは作り方です。コードは要点の抜粋です。

## 🧰 準備

- Fabric の容量（試用版で動きます）
- テナントの設定で、Fabric アプリが使えるようになっていること
- ワークスペースと、レイクハウス1つ
- Python ノートブック1つ（作ったレイクハウスを既定にする）
- 手元の PC に Node.js 22.13 以降の 22 系（アプリの開発用。私は 22.17.0 を使いました）

検査だけで2,500万件ありますが、1台で動く Python ノートブックで足りました。Polars、DuckDB、delta-rs が最初から入っていて、取り込みから集計までの1回の実行は6分ほどです。

https://learn.microsoft.com/ja-jp/fabric/fundamentals/fabric-trial?wt.mc_id=MVP_507439
https://learn.microsoft.com/ja-jp/fabric/data-engineering/using-python-experience-on-notebook?wt.mc_id=MVP_507439

## 📥 新しい検査だけを足す

RDW のデータは、URL に条件を書くと CSV で受け取れます。毎日の取り込みでは、直近14日分と、手元の件数が公開元より少ない月を取り直して、**手元に無い行だけ** を追記します。

```python
# new: 公開元から取り直した行、days: その中に出てくる日付、t: 表の名前
# BASE: レイクハウスの場所、opt(): 接続に使う認証情報
KEYS = {
    "inspections": ["vid", "day", "hm", "station", "kind"],
    "findings": ["vid", "day", "hm", "code"],
}
old = (
    pl.scan_delta(f"{BASE}/Tables/{t}", storage_options=opt())
    .filter(pl.col("day").is_in(days))
    .select(KEYS[t]).unique().collect()
)
add = new.join(old, on=KEYS[t], how="anti", join_nulls=True)
if add.height:
    write_deltalake(f"{BASE}/Tables/{t}", add.to_arrow(), mode="append", storage_options=opt())
```

直近の分を重ねて取るのは、あとから届く検査を拾うためです。同じ範囲を何度取り直しても、行は重複しません。

ナンバーは、鍵つきのハッシュで別の番号（`vid`）に置き換えてから保存します。検査どうしをつなぐには、同じ車だと分かれば十分だからです。

:::details 公開元から取得するコードと、ナンバーの置き換え

```python
import gzip, hashlib, io, urllib.parse, urllib.request
import polars as pl

def get(ds, ext="csv", **q):
    """ds はデータセットの番号（検査なら sgfe-77wx）。q は select、where、limit など"""
    url = f"https://opendata.rdw.nl/resource/{ds}.{ext}?" + urllib.parse.urlencode({"$" + k: v for k, v in q.items()})
    req = urllib.request.Request(url, headers={"Accept-Encoding": "gzip"})
    with urllib.request.urlopen(req, timeout=120) as r:
        b = r.read()
        return gzip.decompress(b) if r.headers.get("Content-Encoding") == "gzip" else b

DATE = "meld_datum_door_keuringsinstantie"
csv = get(
    "a34c-vvps",
    select=f"kenteken,{DATE},gebrek_identificatie",
    where=f"{DATE}>=20261201 AND {DATE}<=20261205",
    limit=3_000_000,
)
rows = pl.read_csv(io.BytesIO(csv), infer_schema=False)

# KEY は最初の1回だけ乱数で作り、レイクハウスの Files に置いた鍵
def vid(plates):
    h = hashlib.blake2b
    return pl.Series("vid", [
        int.from_bytes(h(p.strip().upper().encode(), digest_size=8, key=KEY).digest(), "big", signed=True)
        for p in plates
    ], dtype=pl.Int64)
```

実際には、同時接続を3本までに抑え、混雑のエラーが返ったら時間をあけて取り直しています。
:::

## 🔗 「注意」と「約1年後」をつなぐ

いちばんの肝は、同じ車の検査を日付順に並べて、注意がついた検査と、9〜15か月後の次の検査を1組にするところです。

![](/images/fabric-inspection-outlook/fig-pair.png)

DuckDB のウィンドウ関数を使うと、短い SQL で書けます。`episodes` は、1回の検査を1行にした表です。箇所ごとの状態が、0（指摘なし）、1（注意）、2（車検に通らない状態）で入っています。

```sql
-- 同じ車の「次の検査」を横に並べる
create temp table e as
select *,
       lead(day)   over w as nday,
       lead(joint) over w as n_joint
from episodes
window w as (partition by vid order by ep);

-- ボールジョイントに注意がつき、9〜15か月後に次の検査を受けた車を残す
create temp table pairs as
select vid, day, nday, heavy, n_joint as nx
from e
where joint = 1
  and nday - day between 270 and 456;
```

この組が、5つの箇所を合わせて約165万6千件できました。

:::details 1回の検査をまとめる方法と、箇所ごとのコード

不合格のあとに再検査を受けると、検査の記録が2つになります。そのまま「次の検査」とつなぐと数日後の再検査が相手になってしまうので、90日以内に続く記録は1回の検査としてまとめました。

```sql
select *, sum(is_new) over (partition by vid order by day) as ep
from (
  select *,
         (coalesce(day - lag(day) over (partition by vid order by day), 999) > 90)::int as is_new
  from visits
);
```

箇所ごとの状態は、指摘のコードで決めています。

| 箇所 | 注意のコード | 車検に通らない状態のコード |
| --- | --- | --- |
| タイヤの溝 | AC1 | 205, 206 |
| ダンパー | AC2 | 240, 241 |
| 車体のさび | AC3 | 033〜045 |
| ボールジョイント | AC4 | 186, 259, 260 |
| ブレーキ | AC5 | I21, 311〜313, 351〜354 |
:::

## 🔢 100台あたりの数字にする

あとは、車体ごとに数えるだけです。

```sql
select lower(body) as body,
       count(*) as n,
       avg((nx = 2)::int) as fail,   -- 車検に通らない状態になった割合
       avg((nx = 1)::int) as stay    -- 注意のままだった割合
from pairs join vehicles using (vid)
where heavy = 1                   -- トラック・架装車だけ
group by 1
having count(*) >= 200;
```

最後の `having` が大事です。数台しか記録が無い車種で「100台中50台」と出すと、お客さんを驚かせるだけになっちゃいます。なので **200台に届かない組み合わせは、表に入れません**。

アプリ側では、細かい区分の数字から順に探して、見つからなければ広い区分に移ります。

- トラック: 車体とメーカー → 車体 → トラック・架装車（ダンプやミキサー車など）全体
- 乗用車: 車種と車齢 → 車種 → 乗用車全体

それぞれの区分で、前回の結果ごとに分けた数字も作っています。広い区分に移ったときは、「記録が足りないので、ダンプ全体の数字です」のように画面に書きます。

## 🎯 前の年までの記録で予告して、答え合わせをする

お客さんに数字を見せるなら、その数字がどのくらい当たるのかも知りたいですよね。

そこで、前の年までに結果が出た検査だけで「予告」の表を作り、新しい検査が届くたびに実際の結果と比べています。予告の表では、一度作った年の数字を書き換えません。あとから結果に合わせて直せないようにするためです。

```python
# cells(条件) は、さきほどの集計を区分ごとに並べた SQL を返す
done = book_years()   # 予告の表にもう入っている年
for y in range(2026, dt.date.today().year + 1):
    if y not in done:
        save("forecast_book",
             f"select {y}::int as for_year, * from ({cells(f'nday < make_date({y},1,1)')})",
             "append" if done or y > 2026 else "overwrite")
```

2026年の予告は、2025年までに結果が出た検査だけを使って、さかのぼって作りました。2027年からは、年が明けて最初の実行で作ります。

## 📱 アプリから読む

アプリは Fabric アプリで作りました。画面は React で、開発には Rayfin という開発キットを使います。ひな形の作成から配置まで、コマンドで進められます。

```bash
npm create @microsoft/rayfin@latest my-app
cd my-app
npx rayfin login

# レイクハウスの SQL 分析エンドポイントにつなぐ
npx rayfin connector add --type fabric-sqlanalytics \
  --workspace-id <ワークスペースのID> --item-id <SQL分析エンドポイントのID> \
  --name kensa --operations read

# Fabric に配置する
npx rayfin up --workspace-id <ワークスペースのID>
```

SQL 分析エンドポイントの ID は、Fabric の REST API でレイクハウスの情報を取ると、`properties.sqlEndpointProperties.id` に入っています（取り方は「毎日18時に動かす」のコードにあります）。

接続を追加すると、必要なパッケージの `npm install` コマンドが表示されるので、そのまま実行します。

読みたい表は、`rayfin/connectors/kensa/` に TypeScript のクラスで書いて、同じ場所の `schema.ts` に登録します。

```typescript
@entity()
@role('authenticated', ['read'])
export class Outlook extends Source({
  schema: 'dbo',
  table: 'outlook',
  primaryKey: [],
}) {
  @text({ optional: true }) part?: string;   // 箇所
  @text({ optional: true }) body?: string;   // 車体
  @int({ optional: true }) n?: number;       // 数えた台数（延べ）
  @decimal({ optional: true }) fail?: number; // 車検に通らない状態の割合
  // ほかの列も同じように書く
}
```

画面からは、登録した表を型のついた書き方で読めます。

```typescript
const { kensa } = (await getRayfinClient()).connectors;
const page = await kensa.Outlook
  .select(['part', 'body', 'n', 'fail', 'stay'])
  .where({ heavy: { eq: 1 }, level: { eq: 3 } })   // level 3 は、車体ごとの区分
  .orderBy({ part: 'asc', body: 'asc' })
  .first(1000)
  .executePaginated();
```

アプリが読むのは集計済みの表だけです。2,500万件の検査の行は、画面には渡しません。

https://learn.microsoft.com/ja-jp/fabric/apps/connectors?wt.mc_id=MVP_507439

## ⏰ 毎日18時に動かす

RDW のデータは日本時間の16時台に更新されるので、ノートブックのスケジュールに毎日18:00を登録しました。

ノートブックの最後では、書き換えた表をすぐアプリから読めるように、SQL 分析エンドポイントを更新する API を呼んでいます。

```python
import requests

# W: ワークスペースのID、L: レイクハウスのID
H = {"Authorization": "Bearer " + notebookutils.credentials.getToken("pbi")}
A = "https://api.fabric.microsoft.com/v1"
ep = requests.get(f"{A}/workspaces/{W}/lakehouses/{L}",
                  headers=H, timeout=60).json()["properties"]["sqlEndpointProperties"]["id"]
r = requests.post(f"{A}/workspaces/{W}/sqlEndpoints/{ep}/refreshMetadata?preview=true",
                  headers=H, json={}, timeout=120)
```

取り込みに失敗した日は、集計の表を書き換えずに止めます。画面には前の日の数字が残るので、欠けたデータで計算した数字は出ません。

https://learn.microsoft.com/ja-jp/fabric/data-engineering/sql-analytics-endpoint-metadata-sync?wt.mc_id=MVP_507439

---

# 数字を見て分かったこと

## 同じ注意でも、車体でかなり違う

ボールジョイントに注意がついたトラック100台のうち、約1年後に車検に通らない状態だった台数を、主な車体ごとに並べました。

![](/images/fabric-inspection-outlook/fig-bodies.png)

ミキサー車は22台、消防車は5台です。同じ「ボールジョイントに注意」でも、4倍以上の差がありますね。乗用車でも車種で差があり、前回の結果を問わずに数えると、QASHQAI は31台、乗用車全体では14台です。

## 前回の結果でも差が出る

前回の検査で同じ箇所がどうだったかで分けて、100台のうち約1年後に車検に通らない状態だった台数を並べました。「前回は不合格」は、前回その箇所に基準を満たさない指摘がついていた車です。

| 箇所 | 前回は指摘なし | 前回も注意 | 前回は不合格 |
| --- | --- | --- | --- |
| トラックのボールジョイント | 14台 | 14台 | 21台 |
| トラックのタイヤ | 13台 | 21台 | 24台 |
| 乗用車のボールジョイント | 15台 | 11台 | 25台 |
| 乗用車のタイヤ | 18台 | 20台 | 28台 |

前回が不合格だった車は、どの箇所でも台数が多めですね。一方で、前回も注意だった車の台数は、前回は指摘がなかった車と比べて、箇所によって多かったり少なかったりします。

## 予告はどのくらい当たった？

2026年に届いた検査で答え合わせをした結果が、アプリの「数字の根拠」の画面です。

![](/images/fabric-inspection-outlook/app-proof.png)
*トラックのボールジョイント。点線が予告、赤が実際*

100台あたりの台数を箇所ごとに並べると、こんな感じです。

| 箇所 | トラックの予告 | トラックの実際 | 乗用車の予告 | 乗用車の実際 |
| --- | --- | --- | --- | --- |
| ボールジョイント | 13.9 | 14.1 | 15.7 | 14.3 |
| タイヤの溝 | 14.7 | 14.5 | 19.1 | 18.6 |
| ブレーキ | 8.1 | 8.0 | 4.8 | 4.7 |
| ダンパー | 3.3 | 2.7 | 5.3 | 4.9 |
| 車体のさび | 8.6 | 7.9 | 14.7 | 13.2 |

トラック全体、乗用車全体でまとめると、予告と実際の差は大きいところでも1.5台でした。

予告のためにやっているのは、似た車を200台以上集めて数えることだけです。なので、お客さんにも「同じような車を数えた結果です」と説明できます。

---

# 自社のデータでやるなら

オランダのデータで足りなかったのは、測定値と、そのときにしたことです。溝が2.4mmだったのか1.7mmだったのか、替えたのか様子を見たのかは、公開データの項目にありません。

逆に言うと、どちらも自社で点検をしている会社なら残せる情報なんですよね。

![](/images/fabric-inspection-outlook/fig-own.png)

点検のたびに、車を見分ける番号と一緒に、1か所につき1行の記録を残します。同じ車の次の点検とつなげば、今回の SQL の考え方がそのまま使えます。台数が少ないうちは、「トラック全体のタイヤ」のような広い区分から数え始めれば大丈夫です。

---

# まとめ

知人の困りごとをベースに、どういうデータがあれば何ができるのかを調べて、Fabric でアプリにしてみました。

データさえあれば、それを活用するデータ基盤やアプリを作ること自体は、AI のおかげで簡単になっています。業務を知っている人なら、なおさらですね。

一方で、記録は後からさかのぼって作れません。日本で車1台ごとに追える公開データは見つけられませんでしたが、自社の点検の記録なら、今日からためられます。

なので、「1年後に何を知りたいか」というユースケースを先に考えて、そのために毎回何を残すのかを決めておきたいところです。活用する場面を思い浮かべながら、データをためる仕組みを考えていきましょう！
