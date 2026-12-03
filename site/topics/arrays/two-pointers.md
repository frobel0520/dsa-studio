# Two Pointers 相向雙指標

## 核心直覺

以經典題 **Container With Most Water** 為例：暴力法需要枚舉所有配對 O(n²)，但面積由「**寬度 × 較矮那一側的高度**」決定。

如果把左右指標 `left = 0`、`right = n - 1` 放在最外端（寬度最大），下一步**只能移動較矮的那一側**：
- 移動較高的一側：寬度變小，高度上限仍被較矮那側卡住，面積**絕對不可能變大**。
- 移動較矮的一側：雖然寬度變小，但有機會換到更高的柱子，才可能刷新最大面積。

## 互動動畫

<TwoPointersVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 輸入是**已排序陣列**，要找兩數或三數總和（Two Sum II、3Sum）。
- 需要從兩端向中間夾擠、消除不可能的候選配對（Container With Most Water、Trapping Rain Water、Valid Palindrome）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 左右指標合計最多移動 n 步 |
| 空間複雜度 | O(1) | 只使用常數個指標變數 |

## 常見陷阱

1. **忘記排序就用雙指標（如 3Sum）**：相向夾擠依賴單調性，無序陣列要先排序。
2. **兩側一樣高時怎麼動**：移動哪一側都可以，因為無論留哪一根，另一側都無法再和它組成更大面積。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def max_area(heights: list[int]) -> int:
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        h = min(heights[left], heights[right])
        best = max(best, h * (right - left))
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best
```

```cpp [C++]
#include <algorithm>
#include <vector>

int max_area(const std::vector<int>& heights) {
    int left = 0;
    int right = static_cast<int>(heights.size()) - 1;
    int best = 0;
    while (left < right) {
        int h = std::min(heights[left], heights[right]);
        best = std::max(best, h * (right - left));
        if (heights[left] < heights[right]) {
            ++left;
        } else {
            --right;
        }
    }
    return best;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="two-pointers" />
