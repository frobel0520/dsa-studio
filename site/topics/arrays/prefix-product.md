# Prefix & Suffix 前後綴乘積（Product of Array Except Self）

## 核心直覺

題目禁止使用除法（而且陣列裡可能有 `0` 會除以零！），要求算出「**除了 `nums[i]` 自己以外，其他所有元素的乘積**」。

拆成兩半就豁然開朗：
$$\text{res}[i] = (\text{左邊全部的乘積}) \times (\text{右邊全部的乘積})$$

只需要兩趟線性掃描，直接把結果累積在輸出陣列 `res` 裡：
1. **第 1 趟（左 → 右）**：用變數 `prefix` 累積左側乘積，填入 `res[i] = prefix`。
2. **第 2 趟（右 → 左）**：用變數 `suffix` 累積右側乘積，乘上 `res[i] *= suffix`。

## 互動動畫

試著切換「含 0」測資，看看不用除法為什麼也能完美處理 0：

<PrefixProductVisualizer />

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 左右各掃描一次 |
| 空間複雜度 | O(1) | 不計輸出陣列 `res`，只使用 `prefix` 與 `suffix` 兩個變數 |

## 參考實作（Python / C++）

::: code-group

```python [Python]
def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res
```

```cpp [C++]
#include <vector>

std::vector<int> product_except_self(const std::vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    std::vector<int> res(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; ++i) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; --i) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="product-except-self" />
