# 01 Project Plan — DSA Studio

## 1. 背景與目標

長期依賴 AI 輔助寫程式後，容易逐漸生疏基礎資料結構與演算法的手寫能力與直覺。**DSA Studio** 是一座結合「**互動動畫視覺化**」、「**結構化觀念筆記**」與「**Python / C++ 雙語手寫重刷練習**」的公開靜態知識庫，目標是透過看懂每一步狀態變化、再親手重寫並通過單元測試，重新建立紮實的演算法肌肉記憶。

## 2. 專案級別與規範

- **Harbor 專案級別**：公開級（純靜態網站部署於 GitHub Pages，無登入、無帳號、無使用者私人資料寫入）。
- **硬性規則**：零月費、適用效能驗收（頁面載入與動畫流暢度）、隱私與資安防護（見 `AGENTS.md`）。

## 3. 核心範圍（In Scope）

1. **每個主題必備互動動畫**：
   - 支援播放／暫停、單步前進與後退、速度切換（0.5x / 1x / 2x）、時間軸拖曳、鍵盤 `←` / `→` 操作、測資切換與偽碼行同步高亮。
   - 建構五大共用動畫舞台：陣列／指標、圖論／樹、鏈結串列、決策樹／回溯、DP 表格與位元。
2. **結構化觀念筆記**：
   - 包含直覺說明、辨識訊號（何時該想到此演算法）、時間／空間複雜度分析、常見陷阱、以及 Python / C++ 實作對照。
3. **Python + C++ 雙語手寫練習區**：
   - 每個主題提供 `skeleton`（空白骨架）、`solution`（個人手寫區）、`reference`（CI 驗證用參考解）與完整邊界條件單元測試。
   - 支援一鍵重置 `solution` 回空白骨架，方便反覆重刷。
4. **經典題型與複習進度表**：
   - 依 NeetCode 150 核心分類整理題目與複習紀錄。
5. **AI 蘇格拉底／教練模式**：
   - 寫入 `AGENTS.md`，練習時引導思考而不直接貼完整答案。

## 4. 不在範圍內（Out of Scope）

- 不做使用者登入、雲端進度同步、後端判題伺服器（Online Judge）或資料庫。
- 不依賴任何付費託管、計費 API 或重型商業圖表套件。

## 5. Phase 1 開發藍圖（以 NeetCode 150 全 18 大分類為核心）

Phase 1 目標涵蓋 **NeetCode 150 的 18 大分類**，拆解為 **33 個核心演算法／資料結構動畫主題**（加上暖身示範 Quick Sort，共 34 個主題）：

| 分類 | 核心演算法／資料結構主題 | 共用動畫舞台 | 狀態 |
|---|---|---|---|
| 0. 暖身排序 | Quick Sort（Lomuto Partition） | 陣列／指標舞台 | ✅ 已完成 |
| 1. Arrays & Hashing | Hash Map 頻率計數、Prefix Sum／Product、Bucket Sort／Quickselect | 陣列／指標舞台 | ⏳ 待開發 |
| 2. Two Pointers | 相向雙指標（Palindrome / 3Sum / Trapping Rain Water） | 陣列／指標舞台 | ⏳ 待開發 |
| 3. Sliding Window | 可變長滑動視窗、Monotonic Deque 滑動最大值 | 陣列／指標舞台 | ⏳ 待開發 |
| 4. Stack | 括號與表達式求值、Monotonic Stack 單調堆疊 | 陣列／指標舞台 | ⏳ 待開發 |
| 5. Binary Search | 標準與邊界二分、旋轉陣列與答案空間二分 | 陣列／指標舞台 | ⏳ 待開發 |
| 6. Linked List | 原地反轉與合併、快慢指標 Floyd 判環、LRU Cache（DLL + HashMap） | 鏈結串列舞台 | ⏳ 待開發 |
| 7. Trees | Binary Tree DFS、Binary Tree BFS 層序、BST 驗證與第 k 小 | 圖論／樹舞台 | ⏳ 待開發 |
| 8. Tries | Trie 前綴樹建樹與搜尋 | 圖論／樹舞台 | ⏳ 待開發 |
| 9. Heap / Priority Queue | Binary Heap 上浮／下沉與 Top-K、Two Heaps 動態中位數 | 圖論／樹舞台 | ⏳ 待開發 |
| 10. Backtracking | 決策樹展開與剪枝（子集／排列／組合／N-Queens） | 決策樹舞台 | ⏳ 待開發 |
| 11. Graphs | Graph 建圖（✅）、DFS（✅）、BFS／多源 BFS、Topological Sort、Union-Find | 圖論／樹舞台 | 🚧 2/5 完成 |
| 12. Advanced Graphs | Dijkstra 最短路、MST（Prim / Kruskal）、Bellman-Ford | 圖論／樹舞台 | ⏳ 待開發 |
| 13. 1-D DP | 線性狀態轉移（House Robber / Coin Change / LIS） | DP 表格舞台 | ⏳ 待開發 |
| 14. 2-D DP | 網格與雙字串 DP 表格（Unique Paths / LCS / Edit Distance / 0-1 背包） | DP 表格舞台 | ⏳ 待開發 |
| 15. Greedy & Intervals | 區間排序與合併掃描、Greedy（Kadane / Jump Game） | 陣列／指標舞台 | ⏳ 待開發 |
| 16. Math, Geometry & Bit | 矩陣旋轉／螺旋、Bit Manipulation（XOR / 位元遮罩與位移） | DP 表格與位元舞台 | ⏳ 待開發 |

> 註：技術棧、視覺外觀與 Phase 1 MVP 切分邊界將於設計確認後同步更新至 `docs/03-system-design.md`。
