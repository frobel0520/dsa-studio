# 經典題型與複習進度表

參考 **Blind 75 / NeetCode 150** 核心分類整理。每次不靠 AI 補完、獨立通過測試後更新日期與卡關筆記。

> 狀態標記：`⬜ 未開始` / `🟨 需提示` / `🟩 獨立手寫通過`

## 排序與分治（Sorting & Divide and Conquer）

| 主題／題目 | 對應筆記 | Python | C++ | 最近手寫日期 | 卡關點與複習備忘 |
|---|---|---:|---:|---|---|
| Quick Sort（Lomuto Partition） | [Quick Sort](/topics/sorting/quick-sort) | ⬜ | ⬜ | — | 注意 `i = low - 1` 與 pivot 最後與 `i + 1` 交換 |
| Kth Largest Element（Quickselect） | 待補 | ⬜ | ⬜ | — | 只需遞迴單側，平均時間 O(n) |
| Merge Sort | 待補 | ⬜ | ⬜ | — | 穩定排序，注意暫存陣列合併邊界 |

## 圖論（Graph）

| 主題／題目 | 對應筆記 | Python | C++ | 最近手寫日期 | 卡關點與複習備忘 |
|---|---|---:|---:|---|---|
| Graph 建圖（Adjacency List / Matrix） | [Graph 建圖](/topics/graph/graph-representation) | ⬜ | ⬜ | — | 無向圖別忘記雙向加邊；孤立節點也要先建空串列 |
| Graph DFS 走訪 | [DFS](/topics/graph/dfs) | ⬜ | ⬜ | — | 進入節點或入棧前就標記 `visited`，避免環造成無窮遞迴 |
| Number of Islands（網格 DFS/BFS） | 待補 | ⬜ | ⬜ | — | 四方向邊界檢查與原地標記 |
| Clone Graph | 待補 | ⬜ | ⬜ | — | 用 HashMap 記錄 `oldNode -> newNode` 兼作 visited |
| Course Schedule（拓撲排序／環偵測） | 待補 | ⬜ | ⬜ | — | 三色標記法（未訪／進行中／已完成）或 Kahn's BFS |

## 後續待加入分類

- Arrays & Hashing（Two Sum、Group Anagrams、Top K Frequent）
- Two Pointers & Sliding Window（Container With Most Water、Longest Substring Without Repeating Characters）
- Binary Search（Search in Rotated Sorted Array、Koko Eating Bananas）
- Trees & Heap（Invert Binary Tree、LCA、Merge K Sorted Lists）
- Dynamic Programming（Climbing Stairs、Coin Change、Longest Common Subsequence）
