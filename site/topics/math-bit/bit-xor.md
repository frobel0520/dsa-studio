# Bit Manipulation — XOR 位元消去（Single Number）

## 核心直覺

陣列裡每個數字都剛好出現兩次，只有一個數字落單出現一次。如果不用額外 HashSet（要求 **O(1) 空間**），就靠 **XOR（`^`）** 的三個神奇性質：

1. **自己消自己**：`a ^ a = 0`
2. **與 0 運算不變**：`a ^ 0 = a`
3. **交換律與結合律**：順序完全不影響結果！

把整個陣列全部 XOR 起來，所有成對數字不管隔多遠都會互相抵銷成 `0`，最後留下的就是那個唯一落單的數字！

## 互動動畫

對照十進位與 4-bit 二進位，直接看成對的位元怎麼互相翻轉抵銷：

<BitXorVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 找落單元素（Single Number）、找缺失數字（Missing Number：`0..n` 全部 XOR 陣列）。
- 常見位元技巧：`n & (n - 1)` 消除最低位的 `1`（Number of 1 Bits / Counting Bits / 判斷 2 的冪次）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 單次遍歷 |
| 空間複雜度 | O(1) | 只需一個累積變數 `acc` |

## 參考實作（Python / C++）

::: code-group

```python [Python]
def single_number(nums: list[int]) -> int:
    acc = 0
    for num in nums:
        acc ^= num
    return acc
```

```cpp [C++]
#include <vector>

int single_number(const std::vector<int>& nums) {
    int acc = 0;
    for (int num : nums) {
        acc ^= num;
    }
    return acc;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="single-number" />
