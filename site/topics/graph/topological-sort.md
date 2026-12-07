# Topological Sort 拓撲排序（Kahn's BFS）

## 核心直覺

當任務之間有**先後依賴關係**（例如修課前置條件 `B → A` 代表必先修 B 才能修 A），拓撲排序能排出一個「**所有依賴都被滿足**」的線性順序。

**Kahn's Algorithm（入度 BFS 法）** 直覺像剝洋蔥：
1. 統計每個節點的**入度（`indegree`）**——也就是它還卡著幾個前置條件。
2. 把所有 `indegree == 0`（沒有前置條件）的節點放進 Queue。
3. 每次從 Queue 彈出節點 `u` 加入答案，並把它所有指向的鄰居 `v` 的 `indegree[v] -= 1`；一旦 `indegree[v]` 歸零就推入 Queue。
4. **判環彩蛋**：最後如果排出的節點數 `< n`，代表剩下的節點互相卡死——**圖中一定存在循環依賴（Cycle）**！

## 互動動畫

切換「無環 DAG」與「循環依賴」觀察 Queue 與入度 `in` 的變化：

<TopoSortVisualizer />

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(V + E) | 每個節點進出 Queue 一次，每條邊扣減入度一次 |
| 空間複雜度 | O(V + E) | 鄰接表 + `indegree` 陣列 + Queue |

## 常見陷阱

1. **邊的方向建反**：Course Schedule 給 `(a, b)` 表示「修 `a` 要先修 `b`」，有向邊應是 `b → a`，入度加在 `a` 上。
2. **只檢查有沒有入度為 0 的點就當成無環**：如果圖有兩個分量（一個無環、一個有環），必須用 `len(order) == n` 才能正確判環。

## 參考實作（Python / C++）

::: code-group

```python [Python]
from collections import deque

def can_finish(num_courses: int, prerequisites: list[tuple[int, int]]) -> bool:
    adj: list[list[int]] = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indegree[course] += 1

    queue = deque([i for i in range(num_courses) if indegree[i] == 0])
    taken = 0
    while queue:
        u = queue.popleft()
        taken += 1
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                queue.append(v)
    return taken == num_courses
```

```cpp [C++]
#include <queue>
#include <utility>
#include <vector>

bool can_finish(int num_courses, const std::vector<std::pair<int, int>>& prerequisites) {
    std::vector<std::vector<int>> adj(num_courses);
    std::vector<int> indegree(num_courses, 0);
    for (const auto& [course, pre] : prerequisites) {
        adj[pre].push_back(course);
        ++indegree[course];
    }

    std::queue<int> q;
    for (int i = 0; i < num_courses; ++i) {
        if (indegree[i] == 0) q.push(i);
    }

    int taken = 0;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        ++taken;
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);
        }
    }
    return taken == num_courses;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="topological-sort" />
