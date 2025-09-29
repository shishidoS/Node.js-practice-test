# Express.js + EJS 学習・実験

Node.js/Express.jsを使用したWebアプリケーションの学習と機能検証のためのものです。

## 🚀 概要

このプロジェクトは、モダンなWeb開発技術の理解を深めるために作成しました。Express.jsフレームワークを中心に、以下の技術スタックを実装・検証しています。

## 🛠️ 技術スタック

- **Backend**: Node.js, Express.js 5.x
- **Template Engine**: EJS
- **Frontend**: HTML5, CSS3, Bootstrap 5
- **Development Tools**: Nodemon

## 📁 プロジェクト構成

```
├── server.js              # メインサーバーファイル
├── routes/
│   └── user.js            # ユーザー関連のルーティング
├── views/
│   └── index.ejs          # EJSテンプレート
├── public/
│   ├── index.html         # 静的HTMLファイル
│   └── style.css          # スタイルシート
├── index.js               # JavaScript基礎学習コード
└── package.json           # 依存関係管理
```

## 🔧 実装機能

### 1. RESTful API設計
- [routes/user.js](routes/user.js)でRESTfulなエンドポイントを実装
- GET `/user/` - ユーザー一覧取得
- GET `/user/info` - 特定ユーザー情報取得
- GET `/user/:id` - 動的パラメータによるユーザーID取得

### 2. ミドルウェア実装
- カスタムロギングミドルウェア[`myLogger`](routes/user.js)を実装
- リクエストURLの監視とログ出力機能

### 3. テンプレートエンジン
- [views/index.ejs](views/index.ejs)でサーバーサイドレンダリング
- 動的データの埋め込み（`<%= text %>`）

### 4. モジュラー設計
- ルーティングの分離による保守性の向上
- [server.js](server.js)でのルーター統合管理

## 🎯 学習ポイント

1. **Express.js框架の理解**: ルーティング、ミドルウェア、レスポンス処理
2. **MVC アーキテクチャ**: ビュー、コントローラーの分離
3. **RESTful API設計**: HTTPメソッドとエンドポイント設計
4. **テンプレートエンジン**: サーバーサイドレンダリングの実装
5. **JavaScript ES6+**: アロー関数、const/let、テンプレートリテラル

## 🚀 起動方法

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev
```

サーバーはポート3000で起動します：`http://localhost:3000`

## 📊 API エンドポイント

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | EJSテンプレートページ |
| GET | `/user/` | ユーザー情報（JSON） |
| GET | `/user/info` | 詳細ユーザー情報（JSON） |
| GET | `/user/:id` | 動的IDによるユーザー情報 |

## 💡 今後の拡張予定

- [ ] データベース統合（MongoDB/MySQL）
- [ ] 認証機能の実装
- [ ] RESTful APIの完全実装（POST, PUT, DELETE）
- [ ] フロントエンド框架統合（React/Vue.js）
- [ ] テスト駆動開発の導入

## 📝 学習メモ

このプロジェクトを通じて習得した技術：
- Node.jsのモジュールシステム理解
- Express.jsのミドルウェアパターン
- テンプレートエンジンによる動的ページ生成
- RESTful API設計原則
- モジュラープログラミング

---

**技術的な挑戦と成長**: このプロジェクトは個人学習の一環として作成し、実際のWeb開発における様々な技術要素を実践的に学習するために活用しています。
