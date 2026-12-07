# Hash Map 雜湊查找（Two Sum）

## 核心直覺

當暴力法需要兩層迴圈「對每個元素往後找另一個配對元素」（O(n²)）時，用 **Hash Map** 記錄「**已經看過的數值 → 索引**」，就能用空間換時間：

每走到一個新數字 `num`，只要反問一句：「**我需要的補數 `target - num` 之前出現過嗎？**」
Hash Map 查找平均只要 **O(1)**，整題一次遍歷 O(n) 解決！

## 互動動畫

<HashMapVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 需要反覆查詢「某個值／補數／字元頻率是否出現過」（Two Sum、Group Anagrams、Valid Anagram、Longest Consecutive Sequence）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 單次遍歷，每次查詢／插入平均 O(1) |
| 空間複雜度 | O(n) | 最壞情況需儲存 n - 1 個元素 |

## 常見陷阱

1. **先把全部數字塞進 HashMap 再查詢**：容易不小心「自己配到自己」（例如 `target = 6`、陣列只有一個 `3`）；改用「**邊查邊塞**」就天然不會重複使用同一個索引！

## 參考實作（Python / C++）

::: code-group

```python [Python]
def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
```

```cpp [C++]
#include <unordered_map>
#include <vector>

std::vector<int> two_sum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int need = target - nums[i];
        if (auto it = seen.find(need); it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="two-sum" />
