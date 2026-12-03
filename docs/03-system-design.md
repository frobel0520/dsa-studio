# 03 System Design — DSA Studio（精簡版）

## 1. 系統架構

DSA Studio 採純靜態網站 + 本機雙語練習腳本的雙軌架構：

```text
[Markdown 筆記 (site/topics/)]  +  [Vue 3 動畫元件 (site/visualizers/components/)]
                                              │
                                              ▼
                               [純 TS 步驟產生器 (site/visualizers/engine/)]
                                  ▲ (Vitest 單元測試驗證每步不變量)
                                              │
                                 VitePress 靜態建置 (dist/)
                                              │
                                              ▼
                                 GitHub Pages (公開級靜態託管)

[本機練習 (practice/)]
  ├── Python 3.12 (標準庫 unittest，零外部套件依賴)
  └── C++20 (g++ + 輕量 header-only test_framework.hpp)
```

### 核心設計原則

1. **動畫邏輯與畫面分離**：每個演算法的執行軌跡由純 TypeScript 函式產生 `Step[]` 快照，Vue 元件只負責呈現目前步驟與過渡動畫。此設計讓動畫正確性可直接由 Vitest 驗證。
2. **穩定 ID 位移動畫**：陣列元素攜帶唯一 `id`，透過 CSS `transform: translateX(...)` 定位槽位，交換元素時產生平滑位移而非僅替換數字。
3. **練習與 CI 隔離**：CI 固定執行 `reference` 模式測試（確保測資與參考實作永遠健康）；本機練習執行 `solution` 模式，並可隨時用 `npm run practice:reset` 將 `skeleton` 還原至 `solution`。

## 2. 零月費評估（Harbor 硬性規則）

| 服務項目 | 方案與免費限制 | 預估用量 | 超額處理 |
|---|---|---|---|
| GitHub Repository (Public) | 免費無限公開 repo | 1 個小型靜態專案（< 10 MB） | 不會自動收費 |
| GitHub Pages | 公開 repo 免費（建議站點 < 1 GB、月流量 100 GB 軟上限） | 純文字 + 輕量 JS/SVG（< 5 MB） | 不會自動收費 |
| GitHub Actions | 公開 repo 標準 runner 免費 | 每次 PR / push 約 1～2 分鐘 | 不會自動收費 |
| 前端與測試依賴 | 全開源（VitePress / Vue / Vitest / Python 標準庫 / g++） | 無外部付費 API | 零持續費用 |

## 3. 安全與部署策略（對應 Harbor DeploymentHandbook）

- **部署來源**：僅由 `main` push 或擁有者手動 `workflow_dispatch` 觸發；deploy job 檢查 `GITHUB_REF == refs/heads/main` 與 `GITHUB_ACTOR == GITHUB_REPOSITORY_OWNER`。
- **相依套件稽核**：CI 與部署流程皆執行 `npm audit --audit-level=high`。
- **GitHub Pages CSP**：GitHub Pages 不支援自訂 HTTP 回應標頭。VitePress 建置時會在 `<head>` 產生少量主題初始化內聯腳本與樣式，故於 `<head>` 注入 `<meta http-equiv="Content-Security-Policy">` 並限制 `default-src 'self'`、`object-src 'none'`、`base-uri 'self'`、`form-action 'self'`、`connect-src 'self'`（實際部署後須以瀏覽器開啟實測 console 無 CSP 錯誤）。

## 4. 效能驗收指標與門檻（Harbor 硬性規則）

| 指標 | 驗收門檻 | 量測方式 | 目前狀態 |
|---|---|---|---|
| 靜態建置產物大小 | 首頁與單篇主題初始 JS/CSS 合計（gzip）< 250 KB | `npm run build` 產物檢查 | 待首次建置量測 |
| 動畫步驟產生耗時 | 預設測資產生完整 `Step[]` < 10 ms（不阻塞主執行緒） | Vitest / Node 本機量測 | 待首次測試量測 |
| 正式站頁面載入 | GitHub Pages 正式站首次內容繪製（FCP）< 1.5 s | 部署後以瀏覽器 DevTools 實測 | 待正式部署驗收 |
| 行動裝置互動 | 手機寬度（375px）無水平捲動溢出、動畫按鈕可單手點擊 | 瀏覽器響應式模式實測 | 待正式部署驗收 |
