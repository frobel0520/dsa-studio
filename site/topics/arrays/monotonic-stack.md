# Monotonic Stack 單調堆疊

## 核心直覺

當問題在找「**每個元素右側（或左側）第一個比它大／比它小的元素**」時（例如 Daily Temperatures），暴力法要往後掃 O(n²)。

用一個**單調遞減堆疊**存放「還沒找到更暖日子」的**索引**：
- 每當今天溫度比堆疊頂端更高，代表頂端那一天終於等到升溫了！把它彈出並記錄 `ans[prev] = today - prev`，重複直到堆疊重新維持單調遞減。
- 每個元素最多**進棧一次、出棧一次**，總時間降到線性 O(n)。

## 互動動畫

<MonotonicStackVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 關鍵字：**Next Greater Element**、下一個更高溫度、柱狀圖最大矩形（Largest Rectangle in Histogram）、接雨水（Trapping Rain Water）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 每個索引至多 push 1 次、pop 1 次 |
| 空間複雜度 | O(n) | 最壞情況（嚴格降溫）所有索引留在堆疊中 |

## 常見陷阱

1. **堆疊存數值而不是存索引**：存索引才能同時算出距離 `day - prev` 並回查 `temps[prev]`。
2. **嚴格大於 vs 大於等於**：Daily Temperatures 要「更暖」（嚴格 `>`），相同溫度不算升溫，條件要寫 `temps[stack[-1]] < t`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def daily_temperatures(temps: list[int]) -> list[int]:
    ans = [0] * len(temps)
    stack: list[int] = []
    for day, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = day - prev
        stack.append(day)
    return ans
```

```cpp [C++]
#include <stack>
#include <vector>

std::vector<int> daily_temperatures(const std::vector<int>& temps) {
    std::vector<int> ans(temps.size(), 0);
    std::stack<int> st;
    for (int day = 0; day < static_cast<int>(temps.size()); ++day) {
        while (!st.empty() && temps[st.top()] < temps[day]) {
            int prev = st.top();
            st.pop();
            ans[prev] = day - prev;
        }
        st.push(day);
    }
    return ans;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="monotonic-stack" />
