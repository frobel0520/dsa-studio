# Phase 1 學習路線圖（NeetCode 150 全分類）

Phase 1 以 **NeetCode 150 的 18 大分類** 為藍圖，拆解成核心演算法與資料結構主題；每個主題皆規劃「**觀念筆記 + 互動動畫 + Python / C++ 手寫練習**」。

## 核心主題進度總覽

| 分類 | 編號 | 核心演算法／資料結構 | NeetCode 150 代表題 | 動畫舞台 | 狀態 |
|---|---:|---|---|---|---|
| 暖身排序 | 0 | [Quick Sort 快速排序](/topics/sorting/quick-sort) | （分治與 Partition 基礎） | 陣列／指標 | ✅ 已完成 |
| 1. Arrays & Hashing | 1 | [Hash Map 與頻率計數](/topics/arrays/hash-map) | Two Sum、Group Anagrams | 陣列／指標 | ✅ 已完成 |
| 1. Arrays & Hashing | 2 | [Prefix Sum & Product](/topics/arrays/prefix-product) | Product of Array Except Self | 陣列／指標 | ✅ 已完成 |
| 1. Arrays & Hashing | 3 | Bucket Sort / Quickselect | Top K Frequent Elements | 陣列／指標 | ⏳ 待開發 |
| 2. Two Pointers | 4 | [相向雙指標](/topics/arrays/two-pointers) | 3Sum、Container With Most Water、Trapping Rain Water | 陣列／指標 | ✅ 已完成 |
| 3. Sliding Window | 5 | [可變長滑動視窗](/topics/arrays/sliding-window) | Longest Substring Without Repeating、Min Window Substring | 陣列／指標 | ✅ 已完成 |
| 3. Sliding Window | 6 | Monotonic Deque 滑動最大值 | Sliding Window Maximum | 陣列／指標 | ⏳ 待開發 |
| 4. Stack | 7 | Stack 括號與表達式求值 | Valid Parentheses、Min Stack、RPN | 陣列／指標 | ⏳ 待開發 |
| 4. Stack | 8 | [Monotonic Stack 單調堆疊](/topics/arrays/monotonic-stack) | Daily Temperatures、Largest Rectangle in Histogram | 陣列／指標 | ✅ 已完成 |
| 5. Binary Search | 9 | [標準與左右邊界二分](/topics/arrays/binary-search) | Binary Search、Search a 2D Matrix | 陣列／指標 | ✅ 已完成 |
| 5. Binary Search | 10 | 旋轉陣列與答案空間二分 | Search in Rotated Sorted Array、Koko Eating Bananas | 陣列／指標 | ⏳ 待開發 |
| 6. Linked List | 11 | [原地反轉與 Dummy Head 合併](/topics/linked-list/reverse) | Reverse Linked List、Merge Two Sorted Lists | 鏈結串列 | ✅ 已完成 |
| 6. Linked List | 12 | [快慢指標（Floyd 判環）](/topics/linked-list/cycle) | Linked List Cycle、Reorder List | 鏈結串列 | ✅ 已完成 |
| 6. Linked List | 13 | [Doubly Linked List + HashMap](/topics/linked-list/lru-cache) | LRU Cache | 鏈結串列 | ✅ 已完成 |
| 7. Trees | 14 | [Binary Tree DFS（前／中／後序）](/topics/trees/binary-tree-dfs) | Invert Tree、Max Depth、Diameter、LCA | 圖論／樹 | ✅ 已完成 |
| 7. Trees | 15 | Binary Tree BFS（層序走訪） | Level Order Traversal、Right Side View | 圖論／樹 | ⏳ 待開發 |
| 7. Trees | 16 | BST 驗證與第 k 小元素 | Validate BST、Kth Smallest in BST | 圖論／樹 | ⏳ 待開發 |
| 8. Tries | 17 | [Trie 前綴樹建樹與搜尋](/topics/tries/trie) | Implement Trie、Word Search II | 圖論／樹 | ✅ 已完成 |
| 9. Heap / PQ | 18 | [Binary Heap 上浮／下沉與 Top-K](/topics/heap/binary-heap) | Kth Largest、K Closest Points、Task Scheduler | 圖論／樹 | ✅ 已完成 |
| 9. Heap / PQ | 19 | Two Heaps 動態中位數 | Find Median from Data Stream | 圖論／樹 | ⏳ 待開發 |
| 10. Backtracking | 20 | [決策樹展開與剪枝](/topics/backtracking/subsets) | Subsets、Permutations、Combination Sum、N-Queens | 決策樹 | ✅ 已完成 |
| 11. Graphs | 21 | [Graph 建圖與資料結構](/topics/graph/graph-representation) | 鄰接表與鄰接矩陣建構 | 圖論／樹 | ✅ 已完成 |
| 11. Graphs | 22 | [DFS 深度優先搜尋](/topics/graph/dfs) | Number of Islands、Clone Graph | 圖論／樹 | ✅ 已完成 |
| 11. Graphs | 23 | [BFS 廣度優先搜尋與多源 BFS](/topics/graph/bfs) | Rotting Oranges、Word Ladder | 圖論／樹 | ✅ 已完成 |
| 11. Graphs | 24 | [Topological Sort 拓撲排序](/topics/graph/topological-sort) | Course Schedule I & II | 圖論／樹 | ✅ 已完成 |
| 11. Graphs | 25 | [Union-Find 並查集](/topics/graph/union-find) | Redundant Connection、Connected Components | 圖論／樹 | ✅ 已完成 |
| 12. Advanced Graphs | 26 | [Dijkstra 最短路徑](/topics/graph/dijkstra) | Network Delay Time、Swim in Rising Water | 圖論／樹 | ✅ 已完成 |
| 12. Advanced Graphs | 27 | MST 最小生成樹（Prim / Kruskal） | Min Cost to Connect All Points | 圖論／樹 | ⏳ 待開發 |
| 12. Advanced Graphs | 28 | Bellman-Ford 最短路徑 | Cheapest Flights Within K Stops | 圖論／樹 | ⏳ 待開發 |
| 13. 1-D DP | 29 | [線性狀態轉移](/topics/dp/coin-change) | House Robber、Coin Change、LIS | DP 表格 | ✅ 已完成 |
| 14. 2-D DP | 30 | [網格與雙字串 DP 表格](/topics/dp/lcs) | Unique Paths、LCS、Edit Distance、Target Sum | DP 表格 | ✅ 已完成 |
| 15. Greedy & Intervals | 31 | [區間排序、合併與重疊掃描](/topics/intervals/merge-intervals) | Merge Intervals、Non-overlapping Intervals | 陣列／指標 | ✅ 已完成 |
| 15. Greedy & Intervals | 32 | [Greedy 局部最優與 Kadane](/topics/greedy/kadane) | Maximum Subarray、Jump Game I & II | 陣列／指標 | ✅ 已完成 |
| 16. Math / Bit | 33 | [矩陣旋轉／螺旋與位元運算](/topics/math-bit/bit-xor) | Rotate Image、Spiral Matrix、Single Number、Counting Bits | DP 表格與位元 | ✅ 已完成 |
