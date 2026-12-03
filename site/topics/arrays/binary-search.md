# Binary Search 二分搜尋

## 核心直覺

Binary Search 的本質不只是「在排序陣列找數字」，而是「**只要搜尋空間有單調性，每次檢查中點 `mid` 就能確定淘汰整整一半的候選區間**」。

採用**閉區間 `[left, right]`** 寫法最不容易寫錯：
- 迴圈條件：`while left <= right`（區間內至少還有 1 個元素）
- 中點公式：`mid = left + (right - left) // 2`（避免 C++ 整數溢位）
- 淘汰左半：`left = mid + 1`；淘汰右半：`right = mid - 1`

## 互動動畫

<BinarySearchVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 陣列已排序、部分旋轉排序（Search in Rotated Sorted Array），或要求 O(log n) 時間。
- **答案空間二分**：題目問「滿足某條件的最小速度／最大容量」（例如 Koko Eating Bananas），且可行性呈 `False, False, ..., True, True` 單調分布。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(log n) | 每步將搜尋空間減半 |
| 空間複雜度 | O(1) | 迭代寫法僅需常數額外空間 |

## 常見陷阱

1. **死迴圈**：用 `left <= right` 卻寫成 `left = mid` 或 `right = mid`，當 `left == right` 時永遠無法終止。
2. **C++ 整數溢位**：寫 `(left + right) / 2` 在大索引時會溢位，務必寫 `left + (right - left) / 2`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def binary_search(nums: list[int], target: int) -> int:
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

```cpp [C++]
#include <vector>

int binary_search(const std::vector<int>& nums, int target) {
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) {
            return mid;
        }
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="binary-search" />
