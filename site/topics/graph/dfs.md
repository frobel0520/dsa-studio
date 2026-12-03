# DFS 深度優先搜尋（Depth-First Search）

## 核心直覺

DFS 的策略是「**一路往深處走到沒路，再退回上一個分岔點繼續試另一條路**」。
這種「後進先出（LIFO）」的走法天然對應到函式遞迴的 **Call Stack**（也可以用顯式 Stack 改寫成迴圈）。

只要記住三個動作：

1. 進入節點 `u`：立刻標記 `visited`，避免遇到環（Cycle）時無窮迴圈。
2. 逐一檢查 `adj[u]` 的每個鄰居 `v`：若 `v` 還沒拜訪過，就遞迴深入 `dfs(v)`。
3. 當 `u` 的所有鄰居都探索完畢，從 Call Stack 彈出並回溯回父節點。

## 互動動畫

點選不同**起點節點**並播放，觀察節點顏色、已探索路徑、回溯虛線與右側 **Call Stack** 的即時變化。

<GraphDfsVisualizer />

## 什麼時候該想到這招（辨識訊號）

- **連通性與群集**：計算島嶼數量（Number of Islands）、連通分量（Connected Components）。
- **路徑存在性與列舉**：從起點走到終點的所有路徑、回溯（Backtracking）。
- **環偵測與拓撲排序**：有向圖偵測循環依賴（Course Schedule）。

> 注意：如果題目問「**無權圖的最短路徑**」，應該用 **BFS** 而不是 DFS。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(V + E) | 每個節點最多進入一次，每條邊最多檢查一次（無向圖檢查兩次） |
| 空間複雜度 | O(V) | `visited` 集合佔 O(V)，最壞情況（長鏈圖）Call Stack 深度為 O(V) |

## 常見陷阱

1. **忘記標記 `visited` 或標記時機太晚**：在圖有環時會造成堆疊溢位（Stack Overflow / RecursionError）。
2. **只從節點 0 跑一次 DFS**：如果圖是非連通圖（多個分量），外層要對所有節點 `0 .. n-1` 檢查未拜訪者。
3. **Python 遞迴深度限制**：Python 預設遞迴上限約 1000，遇到大圖（V > 1000）時可改用顯式 `stack` 迴圈寫法。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def dfs_traversal(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
    directed: bool = False,
) -> list[int]:
    adj: list[list[int]] = [[] for _ in range(num_nodes)]
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    for neighbors in adj:
        neighbors.sort()

    visited: set[int] = set()
    order: list[int] = []

    def dfs(u: int) -> None:
        visited.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                dfs(v)

    if 0 <= start < num_nodes:
        dfs(start)
    return order
```

```cpp [C++]
#include <algorithm>
#include <utility>
#include <vector>

std::vector<int> dfs_traversal(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start,
    bool directed = false
) {
    if (start < 0 || start >= num_nodes) {
        return {};
    }

    std::vector<std::vector<int>> adj(num_nodes);
    for (const auto& [u, v] : edges) {
        adj[u].push_back(v);
        if (!directed) {
            adj[v].push_back(u);
        }
    }
    for (auto& neighbors : adj) {
        std::sort(neighbors.begin(), neighbors.end());
    }

    std::vector<bool> visited(num_nodes, false);
    std::vector<int> order;

    auto dfs = [&](auto&& self, int u) -> void {
        visited[u] = true;
        order.push_back(u);
        for (int v : adj[u]) {
            if (!visited[v]) {
                self(self, v);
            }
        }
    };

    dfs(dfs, start);
    return order;
}
```

:::

## Optional 手寫練習

你可以直接展開下方的網頁練習室（內建 VS Code 風格編輯器、Sample IO 與隱藏測資），或在自己本機的 IDE 練習：

<CodePracticePlayground problem-id="graph-dfs" />

```bash
# 本機重置成空白骨架（重刷時使用）
npm run practice:reset -- graph/dfs

# 本機驗證 Python / C++20 實作（含建圖與 DFS）
npm run test:py:practice -- graph/dfs
npm run test:cpp:practice -- graph/dfs
```
