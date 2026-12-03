# 03 System Design — DSA Studio（精簡版）

## 1. 系統架構與技術棧

DSA Studio 採 **VitePress 靜態知識庫 + 互動動畫工作台 + Optional 網頁程式練習室** 的純前端架構（零後端、零月費）：

```text
[Markdown 筆記 (site/topics/)]  +  [Vue 3 + Motion 動畫元件 (site/visualizers/components/)]
                                              │
                                              ▼
                               [純 TS 步驟產生器 (site/visualizers/engine/)]
                                  ▲ (Vitest 單元測試驗證每步不變量)
                                              │
          [Optional 網頁練習室 (CodePracticePlayground.vue)]
            ├── CodeMirror 6 (VS Code 風格編輯器，Python / C++ 語法高亮)
            └── Pyodide WASM (lazy-load，點擊執行時才載入，支援 Sample IO + 隱藏測資)
                                              │
                                 VitePress 靜態建置 (dist/)
                                              │
                                 GitHub Pages (公開級靜態託管)

[本機練習 (practice/)]
  ├── Python 3.12 (標準庫 unittest，零外部套件依賴)
  └── C++20 (g++ -std=c++20 + 輕量 header-only test_framework.hpp)
```

### 視覺與互動設計原則

1. **外觀系統（溫潤筆記配色 + 互動工作台排版）**：
   - 預設 **淺色模式**（柔和紙感米白 `#faf7f2` 底色、暖白卡片 `#fffdf9`、琥珀主色 `#b45309`、低飽和語意色），同步提供暖炭灰 **深色模式**（`#1c1917`）。
   - 桌機寬螢幕下，動畫卡片採「**左側動畫舞台 + 右側程式碼同步高亮／狀態面板**」並排工作台排版；行動裝置自動單欄堆疊。
2. **學習優先、練習選配（Optional Practice）**：
   - 每個主題僅靠直覺說明、互動動畫與參考實作即可完整學會；網頁練習室預設收合，需要動手寫時才展開。
   - 不做自訂輸入測資，每個練習提供清楚的 **Sample IO（公開測資）** 與 **Hidden Tests（隱藏測資）**。
3. **動畫邏輯與畫面分離**：
   - 每個演算法由純 TypeScript 函式產生 `Step[]` 快照，搭配 `motion-v` 與 CSS transform 呈現流暢過渡，並以 Vitest 驗證每步不變量。
4. **C++20 網頁執行限制（照實說明）**：
   - 純靜態 GitHub Pages（零後端、零月費）下，瀏覽器原生編譯 C++20 的 WASM 工具鏈體積過大且不穩；因此網頁內提供完整的 C++20 VS Code 編輯器與測資檢視，實際編譯驗證保留本機 `npm run test:cpp:practice`（真實 `g++ -std=c++20`）。

## 2. Phase 1 MVP 邊界

MVP 目標涵蓋 **4 大共用動畫舞台** 與 **9～10 個高頻核心主題**：

- **陣列／指標舞台**：Quick Sort（✅）、Two Pointers、Sliding Window、Binary Search、Monotonic Stack
- **圖論／樹舞台**：Graph 建圖（✅）、DFS（✅）、BFS（含多源 BFS）
- **鏈結串列舞台**：Linked List 原地反轉 + 快慢指標判環
- **DP 表格舞台**：1D / 2D DP（Coin Change / LCS）

## 3. 零月費評估（Harbor 硬性規則）

| 服務項目 | 方案與免費限制 | 預估用量 | 超額處理 |
|---|---|---|---|
| GitHub Repository (Public) | 免費無限公開 repo | 1 個小型靜態專案（< 10 MB） | 不會自動收費 |
| GitHub Pages | 公開 repo 免費（站點 < 1 GB、月流量 100 GB 軟上限） | 純文字 + 輕量 JS/SVG（< 5 MB） | 不會自動收費 |
| GitHub Actions | 公開 repo 標準 runner 免費 | 每次 PR / push 約 1～2 分鐘 | 不會自動收費 |
| Pyodide CDN（jsDelivr） | 公開開源免費 CDN，僅在使用者展開練習並執行 Python 時由瀏覽器端載入 | 純客戶端執行，零伺服器成本 | 不會自動收費 |

## 4. 安全與部署策略（對應 Harbor DeploymentHandbook）

- **部署來源**：僅由 `main` push 或擁有者手動 `workflow_dispatch` 觸發；deploy job 檢查 `GITHUB_REF == refs/heads/main` 與 `GITHUB_ACTOR == GITHUB_REPOSITORY_OWNER`。
- **相依套件稽核**：CI 與部署流程皆執行 `npm audit --audit-level=high`。
- **GitHub Pages CSP**：
  - 於 `<head>` 注入 `<meta http-equiv="Content-Security-Policy">`。
  - 因 Optional 練習室須從 jsDelivr lazy-load Pyodide（WASM Python），僅針對 `https://cdn.jsdelivr.net` 開放 `script-src` 與 `connect-src` 並允許 `'wasm-unsafe-eval'`；維持 `object-src 'none'`、`base-uri 'self'`、`form-action 'self'`。

## 5. 效能驗收指標與門檻（Harbor 硬性規則）

| 指標 | 驗收門檻 | 量測方式 | 目前狀態 |
|---|---|---|---|
| 靜態建置產物大小 | 一般筆記頁不預載 Pyodide；全站 `dist/` 維持輕量 | `npm run build` 產物檢查 | 本機已量測（首版 1.7 MB），升級後重測 |
| 動畫步驟產生耗時 | 預設測資產生完整 `Step[]` < 10 ms | Vitest 本機量測 | 本機通過（7～10 ms/檔） |
| 正式站頁面載入 | GitHub Pages 正式站首次內容繪製（FCP）< 1.5 s | 部署後以瀏覽器 DevTools 實測 | 待正式部署驗收 |
| 行動裝置與 CSP 實測 | 375px 無水平溢出、console 無 CSP 違規、Pyodide 正常判題 | 瀏覽器實機實測 | 待正式部署驗收 |
