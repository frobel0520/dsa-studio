# 1-D DP — Coin Change 最少硬幣數

## 核心直覺

為什麼「每次先拿最大面額」的貪心法會失敗？
看 `[1, 3, 4]` 湊 **6 元**：貪心會先拿 `4`，剩下 `2` 只能拿兩個 `1`（共 **3 枚**）；但真正最優解是 `3 + 3`（只要 **2 枚**）！

用 **1-D DP** 由小到大解決所有子問題：
- **狀態定義**：`dp[a]` = 湊出金額 `a` 所需的最少硬幣數（初始化 `dp[0] = 0`，其餘設為 `∞`）。
- **狀態轉移**：對每一枚硬幣 `c`（只要 `a - c >= 0`），嘗試把 `c` 當作最後一枚硬幣：
  $$\text{dp}[a] = \min(\text{dp}[a],\ \text{dp}[a - c] + 1)$$

## 互動動畫

按下 **播放** 觀察 `[1, 3, 4]` 湊 6 元時，`dp[6]` 如何透過回看 `dp[3] + 1 = 2` 打敗貪心解：

<CoinChangeVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 求「最少次數／最大價值／總方法數」，且局部貪心會失敗（Coin Change、House Robber、Climbing Stairs、Word Break）。
- 狀態只依賴前面固定幾個較小的索引（1-D 陣列即可存完）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(amount × len(coins)) | 每個金額遍歷一次所有硬幣面額 |
| 空間複雜度 | O(amount) | 一維陣列 `dp[0..amount]` |

## 常見陷阱

1. **初始值設錯**：不能初始化成 `0`（否則 `min` 永遠是 `0`），應設為 `amount + 1`（或 `float('inf')`），最後若仍大於 `amount` 就回傳 `-1`。
2. **硬幣值大於目前金額 `a` 時越界**：在 Python 中負索引 `dp[a - c]` 不會報錯而會靜默讀到陣列尾端！務必加 `if a - c >= 0`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def coin_change(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1
```

```cpp [C++]
#include <algorithm>
#include <vector>

int coin_change(const std::vector<int>& coins, int amount) {
    std::vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (a - c >= 0) {
                dp[a] = std::min(dp[a], dp[a - c] + 1);
            }
        }
    }
    return dp[amount] <= amount ? dp[amount] : -1;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="coin-change" />
