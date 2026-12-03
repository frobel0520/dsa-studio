# Graph 建圖與資料結構

## 核心直覺

寫圖論題的第一步幾乎都是**把輸入的邊列表（Edge List）轉成容易查詢鄰居的結構**。最常見的兩種建圖方式：

- **鄰接表（Adjacency List）**：每個節點對應一個「鄰居清單」。稀疏圖最省空間，跑 DFS / BFS 最常用。
- **鄰接矩陣（Adjacency Matrix）**：用 `V × V` 二維陣列記錄 `matrix[u][v]` 是否有邊（或權重）。判斷兩點有沒有邊只要 O(1)，但空間固定是 O(V²)。

## 互動動畫

按下 **播放** 觀察每加入一條邊時，**圖形**、**鄰接表** 與 **鄰接矩陣** 三者如何同步更新；試著切換「無向圖／有向圖」對照對稱性的差異。

<GraphBuilderVisualizer />

## 什麼時候選哪種結構？

| 比較項目 | 鄰接表（Adjacency List） | 鄰接矩陣（Adjacency Matrix） |
|---|---|---|
| 空間複雜度 | O(V + E) | O(V²) |
| 查詢「u 到 v 是否有邊」 | O(deg(u)) | O(1) |
| 走訪 u 的所有鄰居 | O(deg(u)) | O(V) |
| 適用情境 | 絕大多數演算法題（DFS / BFS / Dijkstra / 拓撲排序） | 稠密圖、節點數很小（V ≤ 500）、Floyd-Warshall |

## 常見陷阱

1. **忘記初始化孤立節點**：如果圖裡有節點完全沒有邊，只靠遍歷 `edges` 動態塞 key 會漏掉它。建圖一開始就先把 `0 .. n-1` 都建好空陣列。
2. **無向圖漏加反向邊**：無向邊 `(u, v)` 必須同時寫 `adj[u].push(v)` 與 `adj[v].push(u)`；有向圖則只寫 `adj[u].push(v)`。
3. **節點編號是 0-based 還是 1-based**：讀題時先確認節點編號起點，避免開陣列越界。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def build_adjacency_list(
    num_nodes: int,
    edges: list[tuple[int, int]],
    directed: bool = False,
) -> list[list[int]]:
    adj: list[list[int]] = [[] for _ in range(num_nodes)]
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    return adj
```

```cpp [C++]
#include <utility>
#include <vector>

std::vector<std::vector<int>> build_adjacency_list(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    bool directed = false
) {
    std::vector<std::vector<int>> adj(num_nodes);
    for (const auto& [u, v] : edges) {
        adj[u].push_back(v);
        if (!directed) {
            adj[v].push_back(u);
        }
    }
    return adj;
}
```

:::

## 下一步

建好鄰接表之後，接著看 [DFS 深度優先搜尋](/topics/graph/dfs) 如何沿著鄰接表展開遞迴與回溯。
