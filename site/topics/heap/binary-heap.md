# Binary Heap 堆積與 Priority Queue

## 核心直覺

Binary Heap（二元堆積）是一棵**用一維陣列直接存下來的完全二元樹**，不需要任何指標：
- 節點 `i` 的父節點在 `(i - 1) // 2`
- 左孩子在 `2 * i + 1`、右孩子在 `2 * i + 2`

在 **Min-Heap** 中，每個父節點永遠 `<=` 兩個子節點，所以**陣列第 0 格永遠是最小值**：
- **插入 `push`**：塞在陣列尾巴，只要比父節點小就一路**上浮（Sift-Up）**，耗時 O(log n)。
- **彈出最小值 `pop_min`**：把尾巴元素移到根節點，只要比孩子大就跟**較小的孩子**交換一路**下沉（Sift-Down）**，耗時 O(log n)。

## 互動動畫

同時觀察上方**完全二元樹**與下方**底層陣列 `[0..n-1]`** 的同步交換：

<BinaryHeapVisualizer />

## 什麼時候該想到這招（辨識訊號）

- **Top-K 問題**：找第 k 大元素（維持大小為 k 的 Min-Heap！）、前 k 高頻元素、距離原點最近的 k 個點。
- **動態取極值**：合併 k 個排序串列（Merge K Sorted Lists）、Dijkstra 最短路徑、雙堆積求資料流中位數（Two Heaps）。

## 複雜度分析

| 操作 | 時間複雜度 | 說明 |
|---|---|---|
| `peek`（看最小值） | O(1) | 直接讀 `heap[0]` |
| `push` / `pop` | O(log n) | 最多沿樹高上浮或下沉 |
| `heapify`（整個陣列建堆） | O(n) | 由下往上 Sift-Down，比逐一 push 的 O(n log n) 更快 |

## 常見陷阱

1. **找「第 k 大」卻誤用 Max-Heap**：用大小為 k 的 **Min-Heap** 才能在超過 k 個時把「太小的淘汰掉」，最後留在堆頂的就是第 k 大（空間只需 O(k)）。
2. **Python `heapq` 只有 Min-Heap**：要當 Max-Heap 用時，把數值取負號 `-x` 放進去即可；C++ 的 `std::priority_queue` 預設則是 Max-Heap，要用 Min-Heap 需寫 `std::greater<int>`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    min_heap: list[int] = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]
```

```cpp [C++]
#include <functional>
#include <queue>
#include <vector>

int find_kth_largest(const std::vector<int>& nums, int k) {
    std::priority_queue<int, std::vector<int>, std::greater<int>> min_heap;
    for (int num : nums) {
        min_heap.push(num);
        if (static_cast<int>(min_heap.size()) > k) {
            min_heap.pop();
        }
    }
    return min_heap.top();
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="kth-largest" />
