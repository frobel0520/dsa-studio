# Backtracking 回溯法（Subsets 決策樹）

## 核心直覺

回溯法其實就是「**在決策樹上跑 DFS**」，而且只需要記住固定三步模板：

1. **做選擇（Choose）**：把候選元素放進目前路徑 `path.append(x)`。
2. **往下展開（Explore）**：遞迴進入下一層決策 `backtrack(i + 1)`。
3. **撤銷選擇（Unchoose / Backtrack）**：退回上一層前把剛才加進去的 `path.pop()` 拿掉，讓另一條分支看到乾淨的狀態。

以 **Subsets（所有子集）** 為例，對每個元素都只有兩個決定：「**選它（左分支）**」或「**不選它（右分支）**」，展開到底部葉節點就會得到全部 2ⁿ 個子集。

## 互動動畫

按下 **播放** 觀察決策樹怎麼一層一層長出來，以及每次到達葉節點後怎麼 `pop()` 回溯去走「不選」的分支：

<BacktrackingVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 題目要求**列舉所有可能解**（Subsets、Permutations、Combination Sum、Palindrome Partitioning、N-Queens）。
- 輸入規模通常偏小（例如 `n <= 15~20`），因為決策樹是指數級 O(2ⁿ) 或 O(n!)。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n · 2ⁿ) | 共有 2ⁿ 個子集，每個子集複製耗時 O(n) |
| 空間複雜度 | O(n) | 遞迴深度與 `path` 長度最多為 n（不含輸出結果空間） |

## 常見陷阱

1. **存進 `res` 時忘記拷貝 `path`**：寫成 `res.append(path)` 會存到同一個 list 參考，最後回溯完全部變成空的 `[]`！務必寫 `res.append(path.copy())`（或 `path[:]`）。
2. **忘記撤銷狀態**：修改了 `path`、`visited` 或棋盤卻沒在遞迴返回後還原，會污染後續分支。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(i: int) -> None:
        if i == len(nums):
            res.append(path.copy())
            return
        path.append(nums[i])
        backtrack(i + 1)
        path.pop()
        backtrack(i + 1)

    backtrack(0)
    return res
```

```cpp [C++]
#include <vector>

void backtrack(
    int i,
    const std::vector<int>& nums,
    std::vector<int>& path,
    std::vector<std::vector<int>>& res
) {
    if (i == static_cast<int>(nums.size())) {
        res.push_back(path);
        return;
    }
    path.push_back(nums[i]);
    backtrack(i + 1, nums, path, res);
    path.pop_back();
    backtrack(i + 1, nums, path, res);
}

std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
    std::vector<std::vector<int>> res;
    std::vector<int> path;
    backtrack(0, nums, path, res);
    return res;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="subsets" />
