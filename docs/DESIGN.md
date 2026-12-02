# Quiet Brain Live — 設計書 v1

作成: 2026-12-01 / 正 (source of truth): notebook-workspace
公開 repo: Mizumawari/quiet-brain-live (public, GitHub Pages)
最終判断: みずまわり / 切り口・運用・教材パック生成: Muse

## 0. 一文で

notebook-workspace の約12年・約500件の一人称記録を正として、
Substack 連載 `The Quiet Brain` を背骨に再編した、ライブ配信用の教材。
完成した記事を読むのではなく、現象を一緒に観察する過程を見せる。

原典は今後も無料のまま。本 repo は原典の代替ではなく、ライブ用の
参照・台本・スライド・配布資料の置き場である。

## 1. 使う資産（すべて実在確認済み、参照のみ）

| 資産 | 置き場 | ライブでの役割 |
|---|---|---|
| 一次資料・書籍原稿 約12万字 | notebook-workspace/research_corpus/ | 核となる passage、SRC 番号で参照 |
| 概念アトラス 89概念・8カテゴリ | concept-atlas / notebook-workspace/_concept_map/ | 用語辞書。概念IDで参照 |
| 伝統知見カード 57枚・ネタ帳49件 | notebook-workspace/tradition-research/ | 対照回 (Season 3) の出典付き材料 |
| Substack Series 1 全10話 + 第0号 | Substack 連載の下書き一式（作業側で保管、本 repo には置かない） | Season 1 の台本原型 |
| C1–C10 英語統合エッセイ | research_corpus/11_global_publications/ | 単発回・合間の回 |
| YouTube 既存動画 日449本/英130本、ライブ約70本 | youtube.com/@mawarimizu4349 他 | 過去回の参照、切り抜き元 |
| 週次論文リサーチ / X調査 | notebook 側の運用 | 対照ブロックの論文1件・現代の語り |

### 聖域ルール
- research_corpus/ は読み取り専用。本 repo に一次資料の本文をコピーしない。
- 本 repo に置くのは参照情報だけ: SRC番号、概念ID、カードID、要約、台本として
  新規に書いた文章。
- 出生データ等の個人データ、運用データ、内部数値は置かない (公開 repo)。

## 2. 立ち位置（教材の型）

- guru / 指南教材にしない。「こうすべき」を渡さず、現象の記述と
  観察の物差しを渡す。
- 常に2層分離:
  1. 伝統／科学側の記述（出典つき）
  2. みずまわりの読み（D = AI/本人仮説と明示、「こう読める」に留める）
- わかりやすさは言葉と入口で担保する。主張は弱めない、丸めない。
  専門語は平易な言い換えを先に置き、日常の場面から入る。
- 感じ方は人と段階で違いうる前提を置く。規範的な語りは状態ではなく
  経路の痕跡でありうる、という本人の位置を継承する。

## 3. アーキテクチャ（3層）

### A. ソース層（既存 repo、読み取り専用）
notebook-workspace + concept-atlas + tradition-research

### B. エピソード層（本 repo、教材本体）
1回 = 1フォルダ、自己完結。

```
episodes/
  season1/
    ep00-manifesto/
    ep01-brain-cant-rest/
    ...
    ep10-what-quiet-is/
  season2/
  season3/
```

各エピソードフォルダの中身（= 教材パック）:
- brief.md — 核の SRC番号、概念ID、伝統カードID、有料/無料区分
- script.md — 60分台本（話す順、passage 引用位置、切り替え指示）
- slides.md — 16:9 スライド原稿（そのまま HTML 化できる形）
- handout.md — 配布資料（ライブ後に Substack 有料添付になる版が正）
- obs.json — OBS シーン定義（導入/本文/対照/Q&A/幕間）
- thumbnail.md — サムネ文案 + 画像指示
- chapters.md — アーカイブ用チャプター + 切り抜き候補（公開後に記入）

### C. 表現層（GitHub Pages + 配信）
- GitHub Pages (本 repo): 視聴者向けの表の顔。
  エピソード一覧、回の要約、handout の無料部分、次回予告、アーカイブへのリンク。
  サーバ不要、静的サイトのみ。push すれば数分で反映。
- 配信: YouTube Live 日本語チャンネル (@mawarimizu4349) を本線。
- 幕間・背景: Technodelic Lab を薄く流す選択肢を残す（教材の邪魔をしない範囲）。
- 英語版: 同じ台本から Substack 記事 + 英語チャンネル録画に転用する。

## 4. 1回のフォーマット

### 標準 60分
| 時間 | ブロック | 素材元 |
|---|---|---|
| 0–05 | 現象フック（日常場面: 休んでも休まらない、スマホ疲れ等） | Series 記事の導入 |
| 05–15 | 自分の言葉で掴む（専門語なしで現象を描写、passage 引用） | 一次記録 |
| 15–35 | 核の読み解き | research_corpus 該当節 |
| 35–50 | 対照: 概念アトラス + 伝統カード1枚 + 論文1件 | 89概念 / カード / 論文リサーチ |
| 50–60 | 観察課題 + Q&A（答えではなく今週の物差しを渡して閉じる） | handout |

### バリエーション
- 30分版: 核を半分に圧縮、対照はカードか論文のどちらか1つ。
- ショート切り抜き: 05–15 のフック部分がそのまま使えるよう台本を書く。

### 画面（OBS 標準シーン）
1. intro — タイトル + 今日の問い1行
2. main — 話者小窓 + スライド大画面、下部テロップに概念ID/出典
3. contrast — 2層分離を左右2カラムで見せる専用レイアウト
4. qa — 質問を大きく出す、スライドなし
5. outro — 観察課題 + 次回予告

## 5. シーズン設計

### Season 1: The Quiet Brain（全11回、第0号 + 本編10話）
既存の下書きが台本原型として揃っているため、最速で開始できる。

| 回 | タイトル | 区分 | 核 |
|---|---|---|---|
| Ep0 | Why I Spent Twelve Years Writing Down What My Own Mind Does | 無料 | マニフェスト、記録の出自と範囲 |
| Ep1 | Why Your Brain Can't Rest — Even When Nothing Is Wrong | 無料 | 自己言及のループ、休めなさ |
| Ep2 | What Quiet Actually Is — It Isn't Silence | 無料 | 静かさ = 配置、思考が引っかからない |
| Ep3 | Knowing Doesn't Quiet the Mind | 無料 | 知ること vs 配置の変化 |
| Ep4 | The Body Keeps the Loop | 有料深部 | 顎・肩・呼吸、配置は身体に住む |
| Ep5 | Trying to Fix the Mind Is the Loop | 有料 | 整えようとする監視がループを回す (SRC_002) |
| Ep6 | A Bad Hour Is a Composite, Not a Verdict | 有料 | 主観の5層モデル (SRC_002 第1・3節) |
| Ep7 | A Good Feeling Can Swallow a Bad Reaction Whole | 有料 | 上書き vs 透明度 (SRC_002 第5節) |
| Ep8 | Why Rest Doesn't Rest You | 有料 | 休息 = 条件の差し引き (SRC_002 第8節) |
| Ep9 | Why Your Phone Leaves You Tired | 有料 | スマホ疲れ = 目・首・注意・確認行動 |
| Ep10 | What Quiet Is, When Nothing Is Added | 有料・統合 | Series 1 統合回 (SRC_002 第9・10節) |

進捗 (2026-12-01): Season 1 全11回分の教材パック作成済み。補助資料は materials/（進行ガイド・安全台詞・画面の読み方・Q&Aバンク・ワークシート・喋り出し集）。概念IDは全11回を概念アトラス辞書と照合済み（materials/concept-mapping.md、48件）。SRC_002 の節対応も原典照合済み。残件は SRC_249・SRC_004 の内容レベルの一致と、要約と原典本文の逐語レベルの一致確認。

入口単発（Season 1 と並行で差し込み可）:
Your Jaw Is Clenched Right Now — 身体への入口、検索需要のある悩みの言葉で入る。

### Season 2: The Body Keeps the Loop（8–10回予定）
顎・呼吸・胸骨振動・姿勢・内受容感覚。YouTube で再生数が伸びている身体系と一致。
原典: 身体系マガジン + C1–C10 の身体系エッセイ。

### Season 3: 伝統との対話（10回予定）
各サイクルの本命カードを1回1枚。白隠「軟酥の法」(SRC_089、格付けE) 等。
無料ライブ → 詳細 handout は Substack 有料、の転換点に置く。

## 6. 制作フロー（本人の手間は週1バッチ）

1. Muse が週次で次回分の教材パック一式を生成する。
   概念ID・出典・SRC番号は実在照合を通してから入れる（推測で入れない）。
2. みずまわりが週1回まとめて確認する（Substack と同じ運用）。
3. ライブ実施（配信開始・公開操作は本人）。
4. アーカイブから Muse が chapters / 切り抜き候補 / Substack 転載原稿を起こす。
5. GitHub Pages は教材パックの公開部分を push して更新する。

## 7. マネタイズ接続

- 無料: YouTube Live + Pages の要約（発見窓口）
- 有料: handout 完全版 + アーカイブ教材を Substack（月 $5 / 年 $50、既存価格）
- 遅れ転載: Medium に要約版を数日遅れで（発見窓口、Metered 区分は記事側に従う）
- 導線: 深い回から書籍『普通に生活してたら、苦が消えていた』へ

原則（Substack 運用から継承）: 入口と転換点は無料、深部と統合回は有料、
全体の6–7割は無料側に置く。

## 8. 検証ゲート（公開前に必ず通す）

- [ ] brief の SRC番号・概念ID・カードID が実在するか照合した
- [ ] passage 引用が原典と一致する（要約を引用と偽らない）
- [ ] 2層分離が崩れていない（伝統の記述と本人の読みが混ざっていない）
- [ ] 断定・吉凶・治療効果の煽り表現がない
- [ ] 公開 repo に個人データ・内部数値・運用情報が混入していない
- [ ] スライドがモバイル幅でも読める（文字サイズ・行数）

## 9. 未決事項（みずまわり判断）

- GitHub Pages の有効化（Settings → Pages → main / root）と公開URLの確認
- 配信曜日・頻度（週1想定）、1回の長さの既定（60分想定）
- 顔出しの有無と OBS レイアウトの最終形
- 英語ライブを別途やるか、録画転用に留めるか
- Season 1 の開始日と、Ep0 を初回ライブにするか録画にするか

## 10. 本 repo の構成

```
.
├── index.html          # Pages トップ（視聴者向け）
├── design.html         # 本設計書の閲覧用ページ
├── episodes.html       # エピソード一覧
├── assets/
│   ├── style.css
│   └── app.js          # episodes.json の描画
├── data/
│   └── episodes.json   # エピソード台帳（状態管理の正）
├── docs/
│   └── DESIGN.md       # 本設計書（正本）
├── materials/          # 喋るための材料 兼 補助資料（進行ガイド/安全/読み方/Q&A/ワークシート/喋り出し集）
├── materials.html      # 資料室ページ
├── episodes/           # 教材パック（順次追加）
└── templates/          # 教材パックの雛形
```

## 11. 見せ方の仕様（Grok レビュー 2026-12-01 を統合）

### サムネイル
- 文字が主役。2行・各行7字前後・合計14字前後、日常の場面の言葉で平述。
  専門語（ループ、PNSE等）と煽り・断定語（正体、衝撃、〜するだけ）は出さない。
- 統一感は書体・配置・左上の Ep 番号バッジで作る。回ごとに色を変えない。
- モバイル縮小表示で読めることが合格ライン。全11回分の文案は reviews/grok-visual.md。

### 画面の安全仕様
- 下部テロップ帯を全シーン固定: 左=概念ID / 中央=出典 / 右=Calm-Stop。
  シーン切り替えで帯の位置を動かさない。Calm-Stop と安全通知は幕間中も消さない。
- intro 開始直後の数秒だけ安全通知を出す（強い光・点滅はない／合わないときは離れてよい）。
- 強調は色ではなく形（深緑の下線・左罫）で。点滅・弾むアニメは全シーン禁止。

### シーン ↔ 進行の対応
| 時間 | シーン |
|---|---|
| 0–05 | intro → main |
| 05–35 | main |
| 35–50 | contrast |
| 50–60 | outro → qa → outro |

### 幕間に Technodelic Lab を使う場合
- 本編スライドの白以下の輝度、動きは音楽より遅く、事前にレンダリングした短いループを使う。
- 薄さは不透明度・ぼかし・彩度落としのいずれかを噛ませる。
- 静止画1枚の代替シーンを OBS 側に必ず1つ用意する。
