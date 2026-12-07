# 03 System Design — DSA Studio（精簡版）

## 1. 系統架構與技術棧

DSA Studio 採 **VitePress 靜態知識庫 + 互動動畫工作台 + Optional 網頁程式練習室 + PWA** 的純前端架構（零後端、零月費）：

```text
[Markdown 筆記 (site/topics/)]  +  [Vue 3 + Motion 動畫元件 (site/visualizers/components/)]
                                              │
                                              ▼
                               [純 TS 步驟產生器 (site/visualizers/engine/)]
                                  ▲ (Vitest 單元測試驗證每步不變量)
                                              │
          [Optional 網頁練習室 (CodePracticePlayground.vue)]
            ├── CodeMirror 6 (展開時動態 import()，VS Code 風格編輯器)
            └── Pyodide WASM (獨立 Blob Web Worker + SHA-384 驗證 + 5 秒逾時強制中止)
                                              │
          [PWA (manifest.webmanifest + sw.js + 全套專屬圖示)]
                                              │
                                 VitePress 靜態建置 (dist/)
                                              │
                      Cloudflare Workers Static Assets (獨立 Origin)

[本機練習 (practice/)]
  ├── Python 3.12 (標準庫 unittest，零外部套件依賴)
  └── C++20 (g++ -std=c++20 + 輕量 header-only test_framework.hpp)
```

### 視覺、互動與安全設計原則

1. **外觀系統（溫潤紙感配色 + 互動工作台排版）**：
   - 預設 **淺色模式**（柔和米白 `#faf7f2` 底色、暖白卡片 `#fffdf9`、琥珀主色 `#b45309`、低飽和語意色），同步提供暖炭灰 **深色模式**（`#1c1917`）。
   - 桌機寬螢幕下，動畫卡片採「**左側動畫舞台 + 右側程式碼同步高亮／狀態面板**」並排工作台排版；行動裝置自動單欄堆疊。
2. **學習優先、練習選配（Optional Practice）**：
   - 每個主題僅靠直覺說明、互動動畫與參考實作即可完整學會；網頁練習室預設收合，展開後才動態載入 CodeMirror 6（零初始載入負擔）。
   - Pyodide 執行於獨立 Blob Web Worker，載入前以 `crypto.subtle.digest('SHA-384')` 驗證 `pyodide@0.27.4/full/pyodide.js` 雜湊，單次執行上限 5 秒，逾時自動 `worker.terminate()` 避免無窮迴圈凍結頁面。
   - 不做自訂輸入測資，每個練習提供 **Sample IO（公開測資）** 與 **Hidden Tests（隱藏測資）**。
3. **PWA 離線快取策略**：
   - `site/public/sw.js` 對 HTML 頁面採 Network-First（確保連網取得最新版、離線回退快取），對同源靜態資源採 Stale-While-Revalidate，不攔截跨來源 CDN（Pyodide）。
   - 全套專屬圖示涵蓋 `favicon.svg`、`favicon-32x32.png`、`apple-touch-icon.png`（180×180）、`icon-192x192.png`、`icon-512x512.png`、`icon-maskable-512x512.png`。
4. **C++20 網頁執行限制（照實說明）**：
   - 純靜態網站（零後端、零月費）下，瀏覽器原生編譯 C++20 工具鏈體積過大且不穩；網頁內提供 C++20 語法編輯草稿，已建立本機 `practice/` 測試包之主題可一鍵複製 `npm run test:cpp:practice` 指令於本機 `g++ -std=c++20` 驗證。

## 2. 零月費評估（Harbor 硬性規則）

| 服務項目 | 方案與免費限制 | 預估用量 | 超額處理 |
|---|---|---|---|
| GitHub Repository (Public) | 免費無限公開 repo | 1 個小型靜態專案（< 10 MB） | 不會自動收費 |
| Cloudflare Workers (Static Assets) | 免費方案每版最多 20,000 檔、單檔 25 MiB；靜態檔請求不計入 Worker 請求數 | 純靜態站（< 150 檔、< 5 MB） | 超過上限拒絕請求，不會自動收費 |
| Workers Observability | `wrangler.toml` 明確設定 `observability.enabled = false`（除錯改用 `wrangler tail`） | 0 付費事件 | 已關閉，零持續費用 |
| GitHub Actions | 公開 repo 標準 runner 免費 | 每次 PR / push 約 1 分鐘 | 不會自動收費 |
| Pyodide CDN（jsDelivr） | 公開開源免費 CDN，僅在使用者展開練習並執行 Python 時由瀏覽器端載入 | 純客戶端執行，零伺服器成本 | 不會自動收費 |

## 3. 安全、部署與 Rollback（對應 Harbor DeploymentHandbook）

- **部署目標**：Cloudflare Workers Static Assets（獨立 origin：`https://dsa-studio.curio-lab.workers.dev/`）。
- **部署來源**：由 `.github/workflows/deploy-worker.yml` 於 `main` push 或擁有者手動 `workflow_dispatch` 觸發；deploy job 使用 `environment: production`，並強制檢查 `GITHUB_REF == refs/heads/main`、`GITHUB_ACTOR == GITHUB_REPOSITORY_OWNER` 與必要 Secrets（`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`）。
- **相依套件稽核**：CI 與部署流程皆執行 `npm audit --audit-level=high`（目前全嚴重度 0 vulnerabilities）。
- **HTTP 安全標頭**：透過 `site/public/_headers` 提供完整 `Content-Security-Policy`（含 `frame-ancestors 'none'`、`manifest-src 'self'`、`worker-src 'self' blob:`，僅對 `https://cdn.jsdelivr.net` 開放 Pyodide 來源與 `'wasm-unsafe-eval'`）、`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy`、`Permissions-Policy`，並對 HTML、`/sw.js`、`/manifest.webmanifest` 設定 `Cache-Control: no-cache`。
- **資安基準審查**：已完成首次基準審查與修復，詳見 [`security/reports/2026-12-06-baseline-audit.md`](../security/reports/2026-12-06-baseline-audit.md)。
- **Rollback 方式**：於本機執行 `npx wrangler rollback` 回退上一版 Worker，或在 GitHub revert 該 PR 讓 CI 重新發布。

## 4. 效能與驗收狀態（Harbor 硬性規則）

| 指標 | 驗收門檻 | 量測方式 | 目前狀態 |
|---|---|---|---|
| 靜態建置與 Code Splitting | 一般筆記頁不預載 CodeMirror 6 或 Pyodide，無 >500 kB chunk 警告 | `npm run build` | **通過**（動態載入後無大 chunk 警告） |
| 動畫引擎與測資回歸測試 | 全部步驟產生器 < 15 ms、網頁測資無無窮迴圈 | `npm test`（Vitest，9 檔 / 31 tests） | **通過**（7～14 ms/檔） |
| 正式站 HTTP 與安全標頭 | 回應 `HTTP/2 200` 且 `_headers`、PWA 端點完整生效 | `curl -sI` 實測 | **通過** |
| 正式站實機 FCP 與行動裝置互動 | Cloudflare 正式站 FCP < 1.5 s、375px 無水平溢出、console 無 CSP 違規 | 真實瀏覽器實機實測 | 待實機確認 |
