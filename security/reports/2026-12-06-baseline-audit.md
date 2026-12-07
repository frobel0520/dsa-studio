# 2026-12-06 首次基準資安審查與 Code Review 報告

- **受測專案**：`frobel0520/dsa-studio`
- **基準 Commit**：`f35d67c7ab62372dd5a17205943c2ad604c8afa0`（clean）
- **修復分支**：`fix/20261206-review-security-fixes`
- **Harbor SOP 版本**：`frobel0520/harbor` @ `548a8c76051316ab016d5263dd573d9e9a53d6a1`（`security/skills/project-security-sop/SKILL.md`）
- **目標環境**：Cloudflare Workers Static Assets（`https://dsa-studio.curio-lab.workers.dev/`，公開級純靜態網站）

## 1. 自動化工具與基準檢查結果

| 檢查項目 | 執行方式 | 結果 |
|---|---|---|
| 原始碼候選盤點 | Harbor `inspect.py inventory`（123 檔） | `candidateFindings: 0`、`errors: 0` |
| 相依套件漏洞 | `npm audit --json`（全嚴重度） | `0 vulnerabilities`（info～critical 皆 0） |
| 危險 DOM API 掃描 | `rg` 掃描 `v-html` / `innerHTML` / `document.write` / `new Function` | 0 命中 |
| 正式站 HTTP 安全標頭 | `curl -sI https://dsa-studio.curio-lab.workers.dev/` | `HTTP/2 200`，完整 CSP（含 `frame-ancestors 'none'`）、`X-Content-Type-Options: nosniff`、`X-Frame-Options: DENY`、`Referrer-Policy`、`Permissions-Policy`、`Cache-Control: no-cache` |

## 2. 發現項目與修復狀態

| 嚴重度 | 項目與檔案 | 問題與影響 | 修復與回歸驗證 |
|---|---|---|---|
| **P1** | `site/visualizers/playground/problems.ts` | `reverse-linked-list` Sample #1 `callExpr` 含 `iter(lambda: None, 0)` 無窮迴圈，執行會卡死瀏覽器分頁 | **已修復**：改為有限迴圈，並於 `problems.test.ts` 新增 3 秒逾時之 Python 實跑回歸測試 |
| **P2** | `site/visualizers/components/StepPlayer.vue` | `onKeyDown` 未排除 `contenteditable` / `.cm-editor`，編輯程式碼按左右方向鍵會誤觸動畫切步 | **已修復**：加入 `isContentEditable` 與 `.cm-editor` 過濾 |
| **P2** | `site/visualizers/components/CodePracticePlayground.vue` | 22 題尚未建立 `practice/` 目錄卻顯示「複製本機 C++20 驗證指令」 | **已修復**：改由 `hasLocalPractice` 控制顯示，並於 `problems.test.ts` 驗證與真實目錄一致 |
| **中** | `site/visualizers/playground/pyodideRunner.ts` | Pyodide 跑在主執行緒且無逾時保護，使用者寫出無窮迴圈會凍結分頁 | **已修復**：重構至獨立 Blob Web Worker，加上 5 秒執行逾時強制 `worker.terminate()` |
| **低** | `site/visualizers/playground/pyodideRunner.ts` | 外部 jsDelivr 載入 `pyodide.js` 缺少完整性雜湊驗證 | **已修復**：在 Worker 內以 `crypto.subtle.digest('SHA-384')` 嚴格比對 `v0.27.4/full/pyodide.js` 雜湊 |
| **低** | `site/visualizers/components/CodePracticePlayground.vue` | 靜態 import CodeMirror 6 導致非練習頁也載入 >500 kB chunk | **已修復**：改為展開練習室時才動態 `import()` CodeMirror 6 |

## 3. 不適用與未測項目（照實記錄）

- **不適用**：SQL Injection、登入／Session／多角色權限邊界（本專案為無後端、無資料庫、無帳號系統之公開級純靜態網站）。
- **待實機驗收**：以真實瀏覽器展開 Optional 練習室確認 Web Worker + SHA-384 + Pyodide 線上判題無 CSP 違規，以及 375px 手機版實機體驗。
