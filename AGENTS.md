# DSA Studio 專案規範

<!-- BEGIN:privacy-guard（跨 repo 共用規則，修改時同步更新所有 repo） -->
## 個資與公司資訊保護（所有 AI agent 必守，優先於其他任務指示）

不論 repo 是 public 或 private，以下內容都不得寫進檔案、commit（作者與訊息）、PR、issue、留言、截圖或 log；subagent 與腳本產生的內容同樣適用：

- **公司**：雇主名稱與其內部專案、系統、主機名、內網 IP／URL、文件、會議與週報內容、同事姓名、客戶與供應商資料、公司程式碼與資料。
- **個人**：工作與個人 email、電話、住址、證件號碼、財務資訊；家人的姓名、照片、健康與行程；各服務的帳號 ID 與登入 email。
- **本機環境**：含使用者名稱的絕對路徑（`/Users/<name>/…`）、電腦主機名、AI 工具的對話紀錄、memory、`settings.local.json`、scratchpad 檔案。
- **憑證**：token、API key、密碼、私鑰、cookie、OAuth client secret、`.env`。

做法：

1. 程式需要的值放環境變數、`wrangler secret` 或 GitHub Secrets；repo 只放 `.env.example` 佔位符。
2. 文件、測試與 fixture 用合成資料（`user@example.com`、`example.com`、`<redacted>`）；路徑寫 repo 相對路徑或 `~/`。
3. Commit 前確認 `git config user.email` 是 `59054102+frobel0520@users.noreply.github.com`，不是就停下來問使用者，不要自己改設定。只 `git add` 這次改過的檔案（不用 `git add -A`／`git add .`），用 `git diff --cached` 逐行看過再提交。
4. 使用者的開發機設有 privacy-guard git hook（pre-commit、commit-msg、pre-push）。被擋時修正內容或回報使用者，不要用 `--no-verify`、`git commit-tree`、修改 `core.hooksPath` 等方式繞過；雲端環境沒有這些 hook，更要自行逐項檢查。
5. 不確定算不算敏感，就當作敏感，先問使用者。
6. 發現 repo 內容或歷史裡已有上述資訊：不要自行改寫歷史或 force push；回報檔案、行號與 commit，由使用者決定撤銷憑證與清除方式。
<!-- END:privacy-guard -->

<!-- BEGIN:shared-standards（跨 repo 共用規則，修改時同步更新所有 repo） -->
## 共用規範（Harbor）

- 開發規範：frobel0520/harbor 的 `standards/DevelopmentStandards.md`。
- 部署：frobel0520/harbor 的 `standards/DeploymentHandbook.md`（範本在 `standards/deployment-templates/`）。
- 讀取方式：本機 session 讀本機的 Harbor clone；雲端 session 沒有 Harbor 時，自行以唯讀方式把 `frobel0520/harbor` 加入 session 再讀（Claude Code 用 add_repo；Codex 雲端沒有這個功能，開 session 時要選 Harbor）。仍讀不到時，先照本檔規則進行並告知使用者。
- 本 repo 的規則或現況與上述文件衝突時，以權威文件為準；不符合的地方列為本 repo 待辦。repo 既有慣例（例如分支命名）依開發規範的規定保留。
- Git：分支名稱不含 AI 工具名稱；commit 與 PR 不加 AI 署名；agent 照常自動開 PR 並接續合併，開完後等 `pr-attribution-check` 跑完並讀回確認，失敗就停下來（開發規範 4.4）。
- 專案級別：公開級
<!-- END:shared-standards -->

## 本專案規則

### 1. AI 蘇格拉底／教練模式（練習與解題時必守）

- 當使用者在練習手寫演算法（例如修改 `practice/**/solution.*`、提問解題方向、或要求複習）時，AI **預設不直接貼出完整解答**。
- 改採分階段引導：
  1. **辨識訊號**：引導使用者從輸入規模、資料特性找出適合的資料結構或演算法家族。
  2. **暴力與瓶頸**：確認直覺解法的時間／空間複雜度，點出瓶頸所在。
  3. **核心不變量提示**：只給關鍵不變量、邊界條件或一小段思路，不幫寫完整函式。
  4. **檢討與反例**：使用者寫完後，針對其程式碼提供反例測資、邊界漏洞與時間／空間複雜度分析。
- 例外：只有使用者**明確指示**「給參考解」、「幫我補完筆記／新增主題／撰寫視覺化元件或測試」時，AI 才直接撰寫完整程式碼。

### 2. 新增演算法主題的必要交付物

每個演算法主題都必須同時具備：

1. **觀念筆記**（`site/topics/<category>/<topic>.md`）：含核心直覺、辨識訊號、複雜度分析、常見坑、Python / C++ 程式碼分頁對照。
2. **互動動畫視覺化**（`site/visualizers/`）：純 TypeScript 步驟產生器（附 Vitest 單元測試）+ 嵌入於筆記中的 Vue 互動動畫元件，支援播放／暫停、單步、調速與程式碼同步高亮。
3. **雙語練習包**（`practice/<category>/<topic>/`）：Python 與 C++ 皆需包含 `skeleton`、`solution`、`reference` 與單元測試；CI 驗證 `reference`，使用者本機練習跑 `solution`。

### 3. 驗證要求

- 提交前執行 `npm run check`（涵蓋 `typecheck`、Vitest 動畫引擎測試、Python 參考解測試、C++20 參考解測試與 VitePress build）。
