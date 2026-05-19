# CLI ToDoリストアプリ

コマンドラインで動作するシンプルなToDoリスト管理アプリケーションです。  
タスクはJSONファイルに保存され、永続的に管理できます。

## 動作環境

- Node.js 18 以上
- 外部パッケージ不要（Node.js 標準モジュールのみ使用）

## 使い方

```bash
# タスクを追加する
node todo.js add 論文を読む

# タスク一覧を表示する
node todo.js list

# タスクを完了にする（IDを指定）
node todo.js done 1

# タスクを削除する（IDを指定）
node todo.js delete 2

# ヘルプを表示する
node todo.js help
```

## 実行例

```
$ node todo.js add 論文を読む
追加しました: [1] 論文を読む

$ node todo.js add ESを書く
追加しました: [2] ESを書く

$ node todo.js list

=== ToDoリスト ===
  [○]   1. 論文を読む  (2026-05-19 15:00)
  [○]   2. ESを書く    (2026-05-19 15:01)

$ node todo.js done 1
完了にしました: 論文を読む

$ node todo.js list

=== ToDoリスト ===
  [✓]   1. 論文を読む  (2026-05-19 15:00)
  [○]   2. ESを書く    (2026-05-19 15:01)

$ node todo.js delete 2
削除しました: ESを書く
```

## データ保存

タスクは `todos.json` に保存されます（`.gitignore` 対象）。
