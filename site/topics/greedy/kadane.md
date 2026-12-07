# Greedy — Kadane 最大連續子陣列

## 核心直覺

找「連續子陣列的最大總和」（Maximum Subarray），Kadane 演算法的核心直覺只有一句話：

> **「如果前面累積的總和已經是負數，它只會拖累我——果斷丟棄，從自己重新開始！」**

每走到 `num` 時，只要比較兩個選項：
- 接在前面後面：`curr + num`
- 拋棄前面、從自己重開：`num`

也就是極簡公式：`curr = max(num, curr + num)`，再同步更新全局最佳解 `best = max(best, curr)`。

## 互動動畫

切換「全負數」測資看看為什麼初始值不能設成 `0`：

<KadaneVisualizer />

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 單次線性掃描 |
| 空間複雜度 | O(1) | 只需 `curr` 與 `best` 兩個變數 |

## 常見陷阱

1. **把 `best` 初始化為 `0`**：如果陣列全是負數（例如 `[-5, -2, -8]`），答案應是 `-2` 而不是 `0`！務必初始化為 `nums[0]`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def max_subarray(nums: list[int]) -> int:
    curr = best = nums[0]
    for num in nums[1:]:
        curr = max(num, curr + num)
        best = max(best, curr)
    return best
```

```cpp [C++]
#include <algorithm>
#include <vector>

int max_subarray(const std::vector<int>& nums) {
    int curr = nums[0];
    int best = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        curr = std::max(nums[i], curr + nums[i]);
        best = std::max(best, curr);
    }
    return best;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="max-subarray" />
