# Dijkstra 最短路徑（加權非負圖）

## 核心直覺

當圖的每條邊有不同的**非負權重（成本／時間）**時，BFS 不再保證最短路，必須升級成 **Dijkstra**：把 BFS 的普通 Queue 換成 **Min-Heap（Priority Queue）**！

核心策略（貪心 + 鬆弛）：
1. 每次從 Min-Heap 彈出「**目前累積距離最小**」的節點 `u`——因為所有邊權重都 ≥ 0，之後不可能再繞出更短的路回到 `u`，所以 `dist[u]` 此刻正式鎖定！
2. 檢查 `u` 的每條出邊 `(u → v, w)`：如果 `dist[u] + w < dist[v]`，就更新 `dist[v]` 並把 `(dist[v], v)` 推進 Min-Heap（稱為**鬆弛 Relaxation**）。

## 互動動畫

觀察起點 **A** 一開始直接到 **B** 需要 4，但經過 **C（1）→ B（+2 = 3）** 成功鬆弛並覆蓋舊距離的過程：

<DijkstraVisualizer />

## 什麼時候該想到這招（辨識訊號）

- **單源最短路徑**且邊權重**皆為非負數**（Network Delay Time、Path with Minimum Effort、Swim in Rising Water）。
- 若題目出現**負權邊**或**限制最多走 K 步**（Cheapest Flights Within K Stops），改用 **Bellman-Ford**。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O((V + E) log V) | 每條邊最多觸發一次 `heappush` |
| 空間複雜度 | O(V + E) | 鄰接表 O(V + E)，Priority Queue 最多 O(E) |

## 常見陷阱

1. **忘記跳過過時的堆項目**：同一個節點可能被鬆弛多次而多次進入 Min-Heap；彈出 `(d, u)` 時務必加 `if d > dist[u]: continue` 跳過舊資料。
2. **誤用在負權圖**：只要存在負權邊，貪心假設「彈出即最短」就會失效。

## 參考實作（Python / C++）

::: code-group

```python [Python]
import heapq

def dijkstra(
    n: int,
    edges: list[tuple[int, int, int]],
    start: int,
) -> list[int]:
    adj: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))

    dist = [float('inf')] * n
    dist[start] = 0
    pq: list[tuple[int, int]] = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))

    return [int(x) if x != float('inf') else -1 for x in dist]
```

```cpp [C++]
#include <functional>
#include <limits>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>

std::vector<int> dijkstra(
    int n,
    const std::vector<std::tuple<int, int, int>>& edges,
    int start
) {
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (const auto& [u, v, w] : edges) {
        adj[u].push_back({v, w});
    }

    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n, INF);
    dist[start] = 0;

    using State = std::pair<int, int>;
    std::priority_queue<State, std::vector<State>, std::greater<State>> pq;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({d + w, v});
            }
        }
    }

    for (int& x : dist) {
        if (x == INF) x = -1;
    }
    return dist;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="dijkstra" />
