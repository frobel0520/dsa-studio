# Sliding Window 可變長滑動視窗

## 核心直覺

當題目問「**連續子陣列／連續子字串**」的最長、最短或滿足某條件的區間時，用兩個同向指標 `left` 與 `right` 維護一個動態視窗 `[left..right]`：

1. **右擴張（`right` 往前）**：納入新元素，更新視窗內狀態（如 `seen` 集合或頻率表）。
2. **左收縮（`while` 條件被破壞）**：只要視窗不再合法（例如出現重複字元），就不斷移出 `s[left]` 並將 `left += 1`，直到重新合法。
3. **更新答案**：此時 `[left..right]` 必定合法，記錄最大／最小長度。

## 互動動畫

<SlidingWindowVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 關鍵字出現 **contiguous subarray / substring**（連續子陣列／子字串）。
- 區間合法性具有單調性（右邊加元素可能破壞合法性，左邊移出元素能恢復合法性）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | `left` 與 `right` 各自最多走過陣列一次，總操作不超過 2n |
| 空間複雜度 | O(min(n, Σ)) | 雜湊集合最多存字元集大小 Σ 個元素 |

## 常見陷阱

1. **只用 `if` 而不是 `while` 收縮**：像 `"dvdf"` 遇到第二個 `'d'` 時，必須一路移出直到把第一個 `'d'` 也移掉（或直接用 dict 記索引並取 `left = max(left, last[ch] + 1)`）。
2. **把 `left` 往回跳**：使用索引字典跳躍時忘記取 `max(left, ...)`，會讓視窗倒退回已排除的區間。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def length_of_longest_substring(s: str) -> int:
    seen: set[str] = set()
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best
```

```cpp [C++]
#include <algorithm>
#include <string>
#include <unordered_set>

int length_of_longest_substring(const std::string& s) {
    std::unordered_set<char> seen;
    int left = 0;
    int best = 0;
    for (int right = 0; right < static_cast<int>(s.size()); ++right) {
        while (seen.count(s[right])) {
            seen.erase(s[left]);
            ++left;
        }
        seen.insert(s[right]);
        best = std::max(best, right - left + 1);
    }
    return best;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="sliding-window" />
