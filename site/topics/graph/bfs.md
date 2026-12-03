# BFS 廣度優先搜尋（Breadth-First Search）

## 核心直覺

與 DFS「一路鑽到底」相反，BFS 像**水波擴散**：用 **Queue（先進先出 FIFO）** 先走完距離起點 1 步的所有節點，再走距離 2 步、3 步……

因此，在**無權圖（每條邊權重相同）**中，BFS **第一次**碰到某個節點時，保證就是從起點到它的**最短路徑**！

## 互動動畫

<GraphBfsVisualizer />

## 什麼時候該想到這招（辨識訊號）

- **無權圖／迷宮的最短步數**（Shortest Path in Binary Matrix、Word Ladder）。
- **多源同時擴散（Multi-source BFS）**：把所有起點一開始就全部放進 Queue（例如 Rotting Oranges 腐爛橘子、Walls and Gates）。
- **二元樹層序走訪**（Level Order Traversal）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(V + E) | 每個節點進出 Queue 各一次，每條邊檢查一次 |
| 空間複雜度 | O(V) | `visited` 與 Queue 最多同時容納 O(V) 個節點 |

## 常見陷阱

1. **在「彈出 Queue」時才標記 `visited`（錯！）**：應該在**推入 Queue 的當下**就立刻標記 `visited`，否則同一個節點會被多個鄰居重複推入 Queue，導致記憶體爆炸或 TLE。
2. **用 Python `list.pop(0)` 當 Queue**：`list.pop(0)` 是 O(n)，務必用 `collections.deque` 的 `popleft()`（O(1)）。

## 參考實作（Python / C++）

::: code-group

```python [Python]
from collections import deque

def shortest_distances(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
) -> list[int]:
    adj: list[list[int]] = [[] for _ in range(num_nodes)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    dist = [-1] * num_nodes
    if not (0 <= start < num_nodes):
        return dist

    dist[start] = 0
    queue = deque([start])
    while queue:
        u = queue.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist
```

```cpp [C++]
#include <queue>
#include <utility>
#include <vector>

std::vector<int> shortest_distances(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start
) {
    std::vector<std::vector<int>> adj(num_nodes);
    for (const auto& [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    std::vector<int> dist(num_nodes, -1);
    if (start < 0 || start >= num_nodes) {
        return dist;
    }

    std::queue<int> q;
    dist[start] = 0;
    q.push(start);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="graph-bfs" />
