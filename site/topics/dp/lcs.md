# 2D DP — LCS 最長共同子序列

## 核心直覺

動態規劃（DP）的核心是「**定義清楚狀態，找出小問題怎麼推導大問題**」。

以經典雙字串題 **Longest Common Subsequence（LCS）** 為例：
- **狀態定義**：`dp[i][j]` 代表 `text1` 前 `i` 個字元與 `text2` 前 `j` 個字元的 LCS 長度。
- **狀態轉移**：
  - 若 `text1[i - 1] == text2[j - 1]`（字元相同）：把這個字元接在前面子問題的答案後面 → **`dp[i][j] = dp[i - 1][j - 1] + 1`**（看左上斜角）
  - 若不相同：至少有一個尾字元不能同時採用，選「捨棄 `text1` 尾字元」或「捨棄 `text2` 尾字元」的較大值 → **`dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])`**（看上方與左方）

## 互動動畫

<DpLcsVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 給定**兩個字串／陣列**，求最長共同子序列、最少編輯距離（Edit Distance）、交錯字串（Interleaving String）。
- 問題具有**重疊子問題**與**最佳子結構**，直接遞迴會有指數級重複計算。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(m × n) | 逐格填滿 m × n 表格 |
| 空間複雜度 | O(m × n) | 表格大小（若只求長度可滾動壓縮成 O(min(m, n))） |

## 常見陷阱

1. **索引差 1（Off-by-one）**：表格刻意多開第 0 列與第 0 欄代表空字串（全為 0），所以 `dp[i][j]` 對應的字元是 `text1[i - 1]` 與 `text2[j - 1]`。
2. **混淆子序列（Subsequence）與子字串（Substring）**：子序列**不需要連續**；若題目要求「最長共同子字串」，不相同時要直接歸零而不是取 `max`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
```

```cpp [C++]
#include <algorithm>
#include <string>
#include <vector>

int longest_common_subsequence(const std::string& text1, const std::string& text2) {
    int m = static_cast<int>(text1.size());
    int n = static_cast<int>(text2.size());
    std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = std::max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="dp-lcs" />
