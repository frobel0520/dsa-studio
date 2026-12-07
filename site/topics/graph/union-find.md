# Union-Find 並查集（Disjoint Set Union）

## 核心直覺

Union-Find 用來極快地回答「**兩個節點是否連通**」與「**動態合併兩個集合**」。
每個集合用一棵樹表示，根節點（`parent[x] == x`）就是整個集合的代表老大：

- **`find(x)`**：一路往上找老大，並在回程把沿途節點直接掛在老大底下（**路徑壓縮 Path Compression**）。
- **`union(u, v)`**：找到兩邊老大 `ru, rv`：
  - 若 `ru == rv`：代表 `u` 和 `v` 原本就在同一群，**再加這條邊就會成環（Cycle）**！
  - 若不同群：把矮樹（rank 較小）掛到高樹底下（**按秩合併 Union by Rank**），並把連通分量數減 1。

## 互動動畫

按下 **播放** 觀察每加入一條邊時，`parent[]`、`rank[]` 與連通分量數怎麼變化，以及遇到邊 `(2, 0)` 時如何立刻偵測出成環：

<UnionFindVisualizer />

## 什麼時候該想到這招（辨識訊號）

- **動態連通性與連通分量數**（Number of Connected Components、Accounts Merge）。
- **無向圖環偵測與多餘邊**（Redundant Connection）。
- **Kruskal 最小生成樹（MST）**：將邊依權重排序後，逐條用 Union-Find 確認不成環就加入。

## 複雜度分析

| 操作 | 時間複雜度 | 說明 |
|---|---|---|
| `find` / `union` | 均攤 O(α(n)) ≈ O(1) | α 為反阿克曼函式，在實際宇宙規模內皆 ≤ 4 |
| 空間複雜度 | O(n) | 儲存 `parent` 與 `rank` 陣列 |

## 常見陷阱

1. **忘記做路徑壓縮或按秩合併**：樹會退化成一條長鏈，單次 `find` 退化到 O(n)。
2. **用 `parent[u] == parent[v]` 判斷同集合（錯！）**：必須呼叫 `find(u) == find(v)` 比較根節點，因為直接父節點可能還沒壓縮。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    parent = list(range(n))
    rank = [0] * n
    components = n

    def find(x: int) -> int:
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            continue
        if rank[ru] < rank[rv]:
            parent[ru] = rv
        elif rank[ru] > rank[rv]:
            parent[rv] = ru
        else:
            parent[rv] = ru
            rank[ru] += 1
        components -= 1
    return components
```

```cpp [C++]
#include <numeric>
#include <utility>
#include <vector>

int count_components(int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<int> parent(n);
    std::iota(parent.begin(), parent.end(), 0);
    std::vector<int> rank(n, 0);
    int components = n;

    auto find = [&](auto&& self, int x) -> int {
        if (parent[x] != x) {
            parent[x] = self(self, parent[x]);
        }
        return parent[x];
    };

    for (const auto& [u, v] : edges) {
        int ru = find(find, u);
        int rv = find(find, v);
        if (ru == rv) continue;
        if (rank[ru] < rank[rv]) parent[ru] = rv;
        else if (rank[ru] > rank[rv]) parent[rv] = ru;
        else { parent[rv] = ru; ++rank[ru]; }
        --components;
    }
    return components;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="union-find" />
