# Merge Intervals 區間排序與合併

## 核心直覺

所有區間題的第一個直覺幾乎都是**先排序**！
把所有區間依**起點 `start` 由小到大排序**之後，可能重疊的區間一定會彼此相鄰：

- 拿目前區間 `[start, end]` 與已合併清單的最後一段 `merged[-1] = [last_s, last_e]` 比較：
  - 若 `start <= last_e`：**有重疊**！更新終點為 `max(last_e, end)`（注意要取 `max`，避免後面較短的區間被包覆時把終點縮短！）。
  - 若 `start > last_e`：**不重疊**，直接開啟一段新區間。

## 互動動畫

切換「經典重疊」與「完全包覆」觀察數線上的區間如何逐一合併：

<MergeIntervalsVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 會議室排程（Meeting Rooms I & II）、插入區間（Insert Interval）、移除最少重疊區間（Non-overlapping Intervals）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n log n) | 主要耗時在排序，後續線性掃描僅 O(n) |
| 空間複雜度 | O(n) | 儲存輸出合併結果 |

## 常見陷阱

1. **直接寫 `merged[-1][1] = end` 忘記取 `max`**：當 `[1, 10]` 後面接 `[2, 5]` 時，會錯誤地把終點從 `10` 蓋成 `5`！

## 參考實作（Python / C++）

::: code-group

```python [Python]
def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

```cpp [C++]
#include <algorithm>
#include <vector>

std::vector<std::vector<int>> merge_intervals(std::vector<std::vector<int>> intervals) {
    if (intervals.empty()) return {};
    std::sort(intervals.begin(), intervals.end());
    std::vector<std::vector<int>> merged = {intervals[0]};
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] <= merged.back()[1]) {
            merged.back()[1] = std::max(merged.back()[1], intervals[i][1]);
        } else {
            merged.push_back(intervals[i]);
        }
    }
    return merged;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="merge-intervals" />
