# 01 Project Plan — DSA Studio

## 1. 背景與目標

長期依賴 AI 輔助寫程式後，容易逐漸生疏基礎資料結構與演算法的手寫能力與直覺。**DSA Studio** 是一座結合「**互動動畫視覺化**」、「**結構化觀念筆記**」與「**Optional 網頁／本機雙語練習**」的公開靜態知識庫，目標是透過「先看懂每一步狀態變化、有需要再親手寫過測資」，重新建立紮實的演算法直覺與手寫能力。

## 2. 專案級別與規範

- **Harbor 專案級別**：公開級（純靜態網站部署於 Cloudflare Workers Static Assets，無登入、無帳號、無使用者私人資料寫入，支援 PWA 離線使用）。
- **硬性規則**：零月費、適用效能驗收（頁面載入與動畫流暢度）、隱私與資安防護（見 `AGENTS.md`）。

## 3. 核心範圍（In Scope）

1. **每個主題必備互動動畫**：
   - 支援播放／暫停、單步前進與後退、速度切換（0.5x / 1x / 2x）、時間軸拖曳、鍵盤 `←` / `→` 操作與程式碼行同步高亮。
   - 五大共用動畫舞台皆已完成：陣列／指標、鏈結串列、圖論／樹、DP 表格與位元、決策樹／回溯。
2. **結構化觀念筆記**：
   - 僅靠直覺說明、互動動畫、辨識訊號、複雜度分析、常見陷阱與 Python / C++ 參考實作即可學會該演算法。
3. **Optional 網頁程式練習室與本機雙語練習**：
   - 網頁內提供預設收合的 VS Code 風格練習室（動態載入 CodeMirror 6 + Web Worker 隔離 Pyodide Python 執行），內建 Sample IO 與隱藏測資。
   - 本機 `practice/` 支援 Python + C++20 雙語骨架重置與單元測試。
4. **PWA 離線閱讀與經典題型進度表**：
   - 手機加入主畫面即享全螢幕體驗與專屬 App Icon；依 NeetCode 150 追蹤複習紀錄。
5. **AI 蘇格拉底／教練模式**：
   - 寫入 `AGENTS.md`，練習時引導思考而不直接貼完整答案。

## 4. 不在範圍內（Out of Scope）

- 不做使用者登入、雲端進度同步、後端判題伺服器（Online Judge）或資料庫。
- 不依賴任何付費託管、計費 API 或重型商業圖表套件。

## 5. Phase 1 開發藍圖與目前進度（25 / 34 完成，全 18 類 100% 覆蓋）

| 分類 | 核心演算法／資料結構主題 | 共用動畫舞台 | 狀態 |
|---|---|---|---|
| 0. 暖身排序 | Quick Sort（✅） | 陣列／指標舞台 | ✅ 1/1 完成 |
| 1. Arrays & Hashing | Hash Map（✅）、Prefix & Suffix（✅）、Bucket Sort／Quickselect（⏳） | 陣列／指標舞台 | 🚧 2/3 完成 |
| 2. Two Pointers | 相向雙指標（✅） | 陣列／指標舞台 | ✅ 1/1 完成 |
| 3. Sliding Window | 可變長滑動視窗（✅）、Monotonic Deque（⏳） | 陣列／指標舞台 | 🚧 1/2 完成 |
| 4. Stack | Monotonic Stack（✅）、括號與表達式求值（⏳） | 陣列／指標舞台 | 🚧 1/2 完成 |
| 5. Binary Search | 標準與邊界二分（✅）、旋轉陣列與答案空間二分（⏳） | 陣列／指標舞台 | 🚧 1/2 完成 |
| 6. Linked List | 原地反轉（✅）、Floyd 快慢指標判環（✅）、LRU Cache（✅） | 鏈結串列舞台 | ✅ 3/3 完成 |
| 7. Trees | Binary Tree DFS（✅）、Binary Tree BFS（⏳）、BST 驗證（⏳） | 圖論／樹舞台 | 🚧 1/3 完成 |
| 8. Tries | Trie 前綴樹（✅） | 圖論／樹舞台 | ✅ 1/1 完成 |
| 9. Heap / Priority Queue | Binary Heap（✅）、Two Heaps 中位數（⏳） | 圖論／樹舞台 | 🚧 1/2 完成 |
| 10. Backtracking | 決策樹展開與回溯 Subsets（✅） | 決策樹舞台 | ✅ 1/1 完成 |
| 11. Graphs | Graph 建圖（✅）、DFS（✅）、BFS（✅）、Topological Sort（✅）、Union-Find（✅） | 圖論／樹舞台 | ✅ 5/5 完成 |
| 12. Advanced Graphs | Dijkstra 最短路（✅）、MST（⏳）、Bellman-Ford（⏳） | 圖論／樹舞台 | 🚧 1/3 完成 |
| 13. 1-D DP | Coin Change 線性狀態轉移（✅） | DP 表格舞台 | ✅ 1/1 完成 |
| 14. 2-D DP | LCS 雙字串 DP 表格（✅） | DP 表格舞台 | ✅ 1/1 完成 |
| 15. Greedy & Intervals | Merge Intervals（✅）、Kadane 最大子陣列（✅） | 陣列／指標舞台 | ✅ 2/2 完成 |
| 16. Math, Geometry & Bit | Bit Manipulation XOR 消去（✅） | DP 表格與位元舞台 | ✅ 1/1 完成 |

> 註：剩餘 9 個進階細項主題（Bucket Sort、Monotonic Deque、Valid Parentheses Stack、Rotated Binary Search、Binary Tree BFS、BST Validation、Two Heaps、MST、Bellman-Ford）暫列為 Phase 1 收尾待辦，視後續學習需求逐步補齊。
