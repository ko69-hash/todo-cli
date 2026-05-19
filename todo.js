#!/usr/bin/env node
/**
 * CLI ToDoリストアプリ
 * コマンドライン上でタスクを管理するシンプルなToDoアプリケーション
 */

const fs = require("fs");
const path = require("path");

const TODO_FILE = path.join(__dirname, "todos.json");

function loadTodos() {
  if (fs.existsSync(TODO_FILE)) {
    return JSON.parse(fs.readFileSync(TODO_FILE, "utf-8"));
  }
  return [];
}

function saveTodos(todos) {
  fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2), "utf-8");
}

function nextId(todos) {
  if (todos.length === 0) return 1;
  return Math.max(...todos.map((t) => t.id)) + 1;
}

function now() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function addTask(title) {
  const todos = loadTodos();
  const task = { id: nextId(todos), title, done: false, createdAt: now() };
  todos.push(task);
  saveTodos(todos);
  console.log(`追加しました: [${task.id}] ${title}`);
}

function listTasks() {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log("タスクがありません。");
    return;
  }
  console.log("\n=== ToDoリスト ===");
  for (const task of todos) {
    const status = task.done ? "✓" : "○";
    const id = String(task.id).padStart(3);
    console.log(`  [${status}] ${id}. ${task.title}  (${task.createdAt})`);
  }
  console.log();
}

function completeTask(id) {
  const todos = loadTodos();
  const task = todos.find((t) => t.id === id);
  if (!task) { console.log(`ID ${id} のタスクが見つかりません。`); return; }
  if (task.done) { console.log(`すでに完了済みです: ${task.title}`); return; }
  task.done = true;
  saveTodos(todos);
  console.log(`完了にしました: ${task.title}`);
}

function deleteTask(id) {
  const todos = loadTodos();
  const task = todos.find((t) => t.id === id);
  if (!task) { console.log(`ID ${id} のタスクが見つかりません。`); return; }
  saveTodos(todos.filter((t) => t.id !== id));
  console.log(`削除しました: ${task.title}`);
}

function printHelp() {
  console.log(`
CLI ToDoリストアプリ

使い方:
  node todo.js add <タスク名>    タスクを追加する
  node todo.js list              タスク一覧を表示する
  node todo.js done <ID>         タスクを完了にする
  node todo.js delete <ID>       タスクを削除する
  node todo.js help              このヘルプを表示する

例:
  node todo.js add 論文を読む
  node todo.js list
  node todo.js done 1
  node todo.js delete 2
`);
}

const [, , command, ...args] = process.argv;

if (!command) { printHelp(); process.exit(0); }

switch (command) {
  case "add": {
    if (args.length === 0) { console.error("エラー: タスク名を指定してください。"); process.exit(1); }
    addTask(args.join(" "));
    break;
  }
  case "list":
    listTasks();
    break;
  case "done": {
    if (args.length === 0) { console.error("エラー: タスクIDを指定してください。"); process.exit(1); }
    const doneId = parseInt(args[0], 10);
    if (isNaN(doneId)) { console.error("エラー: IDは整数で指定してください。"); process.exit(1); }
    completeTask(doneId);
    break;
  }
  case "delete": {
    if (args.length === 0) { console.error("エラー: タスクIDを指定してください。"); process.exit(1); }
    const delId = parseInt(args[0], 10);
    if (isNaN(delId)) { console.error("エラー: IDは整数で指定してください。"); process.exit(1); }
    deleteTask(delId);
    break;
  }
  case "help":
    printHelp();
    break;
  default:
    console.error(`不明なコマンド: ${command}`);
    printHelp();
    process.exit(1);
}
