# Quiet Brain Live

ライブ配信用の教材。素材の正は [notebook-workspace](https://github.com/Mizumawari/notebook-workspace)（約12年・約500件の一人称記録）、背骨は Substack 連載 **The Quiet Brain**。

- **視聴者向けサイト (GitHub Pages)**: この repo のルートがそのままサイトです。`index.html` がトップ、`episodes.html` が一覧、`design.html` が設計書の閲覧用ページ。
- **設計書の正本**: [`docs/DESIGN.md`](docs/DESIGN.md)
- **エピソード台帳の正**: [`data/episodes.json`](data/episodes.json)
- **教材パック**: `episodes/season*/ep*/` に1回分ずつ（brief / script / slides / handout / obs / thumbnail / chapters）。雛形は [`templates/episode-pack/`](templates/episode-pack/)

## GitHub Pages の有効化（repo 作成者の一回操作）

Settings → Pages → Build and deployment → Source: **Deploy from a branch** / Branch: **main** / Folder: **/ (root)** → Save。
数分後に `https://mizumawari.github.io/quiet-brain-live/` で公開されます。

## ルール

- 一次資料の本文をこの repo にコピーしない。参照は SRC番号・概念ID・カードID で行う。
- 個人データ・運用データ・内部数値は置かない（public repo）。
- 伝統／科学側の記述と、本人の読み（仮説）は分けて書く。
