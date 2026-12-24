# KŌBŌ 蛋糕室 — 手機訂購 App

手工烘焙訂購、會員集點、票券管理與青田街門市內用訂位的純前端 React 應用程式。

## 主要功能

- **商品瀏覽與分類**：首頁精選、限時優惠、麵包、蛋糕與餅乾目錄
- **購物車與結帳**：品項數量調整、自取/配送選項、訂單完成紀錄
- **收藏清單**：快速儲存與管理喜愛商品
- **會員中心**：集點明細、點數兌換、票券管理與會員權益說明
- **內用訂位**：青田街門市預約與訂位紀錄管理
- **常見問題與品牌介紹**：門市資訊與常見問答

> 資料預設使用瀏覽器 `localStorage` 保存，無需額外啟動後端伺服器即可運作。

## 技術棧

- **核心框架**：React 19 + TypeScript 7
- **建置工具**：Vite 8（`@vitejs/plugin-react`）
- **樣式**：Tailwind CSS 4（`@tailwindcss/vite`）
- **CI/CD 部署**：GitHub Actions + GitHub Pages

## 環境需求

- Node.js `>= 20`（CI 使用 Node.js 22 LTS）
- npm `>= 10`

## 本地開發操作

### 1. 安裝套件

```bash
npm install
```

> 若在 CI 或需完全重現 `package-lock.json` 版本時，請使用：
>
> ```bash
> npm ci
> ```

### 2. 啟動開發伺服器

```bash
npm run dev
```

啟動後於瀏覽器開啟 [http://localhost:3000](http://localhost:3000)。

### 3. 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（Port `3000`，允許區網連線） |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run build` | 建置正式版靜態檔案至 `dist/` |
| `npm run preview` | 本地預覽建置後的 `dist/` 產物（Port `4173`） |
| `npm run clean` | 跨平台刪除 `dist/` 建置輸出資料夾 |

## GitHub Actions 自動部署（GitHub Pages）

部署工作流程定義於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

### 首次啟用步驟

1. 前往 GitHub 儲存庫的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
3. 將程式碼推送至 `main` 分支，或在 **Actions → Deploy to GitHub Pages** 手動點擊 **Run workflow** 觸發部署。
4. 部署完成後即可透過 `https://<你的帳號>.github.io/<儲存庫名稱>/` 訪問（本專案為 `https://YIN94111.github.io/K-B-Bakery/`）。

### Workflow 執行流程

- **觸發條件**：推送至 `main` 分支（`push`）或手動觸發（`workflow_dispatch`）
- **併發控制**：同一時間僅保留最新一次 `pages` 部署，避免舊任務覆蓋新版本
- **最小權限**：僅宣告 `contents: read`、`pages: write`、`id-token: write`
- **Build Job**：
  1. `actions/checkout@v4` 檢出程式碼
  2. `actions/setup-node@v4` 設定 Node.js 22 並啟用 npm 快取
  3. `npm ci` 依 lockfile 嚴格安裝相依套件
  4. `npm run lint` 執行 TypeScript 型別檢查
  5. `npm run build` 以 `VITE_BASE_PATH=/${{ github.event.repository.name }}/` 建置正式版
  6. `actions/configure-pages@v5` 與 `actions/upload-pages-artifact@v3` 上傳 `dist/`
- **Deploy Job**：透過 `actions/deploy-pages@v4` 發布至 `github-pages` 環境

## 專案目錄結構

```text
K-B-Bakery/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Pages 自動部署工作流程
├── src/
│   ├── assets/images/        # 產品與門市圖片素材（由 Vite 打包）
│   ├── components/           # 共用元件（BottomTabNav、KoboImage）
│   ├── context/              # KoboContext 全域狀態與 localStorage 同步
│   ├── data/                 # 初始商品、訂單、票券、訂位資料與圖片對應
│   ├── screens/              # 各頁面畫面元件
│   ├── types/                # TypeScript 型別定義
│   ├── App.tsx               # 狀態式頁面切換入口
│   ├── index.css             # Tailwind v4 主題變數與全域樣式
│   └── main.tsx              # React 掛載入口
├── design/                   # 設計稿參考檔
├── .env.example              # 環境變數範例檔（不含實際金鑰）
├── .gitignore                # Git 忽略規則
├── index.html                # HTML 入口
├── package.json              # 專案設定與腳本
├── package-lock.json         # 相依套件版本鎖定檔
├── tsconfig.json             # TypeScript 設定
└── vite.config.ts            # Vite 建置與 base 路徑設定
```

## 環境變數說明

若有新增環境變數需求，請參考 `.env.example` 建立本地 `.env`（已被 `.gitignore` 排除，切勿提交真實金鑰至版控）：

- `VITE_BASE_PATH`：選填。預設為 `./`（相對路徑，同時適用於本地與子路徑部署）；GitHub Actions 會自動傳入 `/<repo-name>/`。
- `DISABLE_HMR`：選填。設為 `true` 時停用 Vite HMR 與檔案監看。

## 工程設定異動紀錄

以下記錄本次專案整理與上線準備所做的關鍵操作：

1. **`package.json` 整理與套件安裝**
   - 將 `name` 由 `react-example` 更新為 `k-b-bakery`，補上 `version`、`description` 與 `engines.node >= 20`。
   - 依實際程式碼引用狀況，僅保留執行期必備套件 `react`、`react-dom` 於 `dependencies`。
   - 將建置與開發工具（`vite`、`@vitejs/plugin-react`、`tailwindcss`、`@tailwindcss/vite`、`typescript`、`@types/*`）移至 `devDependencies`。
   - 移除專案未使用的範本套件（`@google/genai`、`express`、`dotenv`、`@types/express`、`lucide-react`、`motion`、`autoprefixer`、`esbuild`、`tsx`），縮減安裝體積。
   - 將 `clean` 腳本改寫為 Node.js 跨平台指令，確保 Windows / macOS / Linux 皆可正常執行。
   - 執行 `npm install` 產生 `package-lock.json`（安裝 43 個套件、0 個安全性弱點）。

2. **圖片資源打包與 `vite.config.ts` 優化**
   - 將 [`src/data/koboData.ts`](src/data/koboData.ts) 中原本寫死的 `/src/assets/images/...` 根目錄字串路徑，改為 ES 模組靜態 `import`，讓 Vite 自動加上 content hash 打包並相容 GitHub Pages 子路徑部署，避免正式環境圖片 404。
   - 於 `resolveKoboImage` 保留 `LEGACY_LOCAL_IMAGE_MAP` 相容舊版 `localStorage` 中可能留存的字串路徑。
   - 更新 [`vite.config.ts`](vite.config.ts)：設定 `base: process.env.VITE_BASE_PATH || './'`、移除不再需要的 `copy-unbundled-src-assets` 複製外掛（減少 `dist/` 中重複的圖片檔案），並將 `__dirname` 改為 `import.meta.dirname` 以消除 Vite 8 警告。

3. **`.gitignore` 強化**
   - 涵蓋套件目錄（`node_modules/` 等）、建置產物（`dist/`、`build/`）、測試覆蓋率、暫存與快取檔、Log 檔、環境變數與憑證/金鑰檔（保留 `!.env.example`）、作業系統自動檔（`.DS_Store`、`Thumbs.db`）、編輯器設定（`.vscode/*`、`.idea/` 等）與本機部署工具快取。

4. **GitHub Actions 部署流程建置**
   - 新增 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，串接安裝、型別檢查、建置與 GitHub Pages 官方部署流程。

5. **驗證項目**
   - `npm run lint`（`tsc --noEmit`）通過，無型別錯誤。
   - `npm run build` 建置成功（無警告，15 張圖片皆正確打包至 `dist/assets/`，HTML 引用路徑為相對路徑 `./assets/...`）。
   - `npm run dev` 開發伺服器可正常啟動並回應頁面請求。
