# Quick Sort 快速排序

## 核心直覺

Quick Sort 採**分治法（Divide and Conquer）**：每一輪挑一個基準值 **pivot**，透過 **partition（分區）** 把小於等於 pivot 的元素都移到左邊、大於 pivot 的移到右邊。分區完成後，pivot 就已經站在最終正確的位置上，再分別遞迴處理左右兩側即可。

### 核心不變量（Lomuto Partition）

掃描指標 `j` 從 `low` 走到 `high - 1` 的過程中，始終維持：

- `arr[low .. i]`：全部 `<= pivot`
- `arr[i + 1 .. j - 1]`：全部 `> pivot`
- `arr[high]`：尚未就位的 `pivot`

## 互動動畫

按下 **播放** 或使用鍵盤 `←` / `→` 逐步觀察每個元素怎麼滑動交換，也可以切換「完全反序」看看最壞情況下每次分區只縮減 1 個元素的現象。

<QuickSortVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 需要**原地（in-place）**排序，希望平均時間 O(n log n) 且空間開銷小（不開 O(n) 輔助陣列）。
- 題目問「第 k 大／第 k 小元素」時，Quick Sort 的 partition 思想直接演化成 **Quickselect**（平均 O(n)）。
- 題目要求依某個條件把陣列分成兩區或三區（例如荷蘭國旗問題 / 3-way partition）。

## 複雜度分析

| 情況 | 時間複雜度 | 空間複雜度（遞迴堆疊） | 說明 |
|---|---|---|---|
| 最佳 | O(n log n) | O(log n) | 每次 pivot 剛好把區間對半分 |
| 平均 | O(n log n) | O(log n) | 隨機或一般分布資料 |
| 最壞 | O(n²) | O(n) | 陣列已排序／反序且固定取端點作 pivot（可用隨機 pivot 或三數取中避免） |

## 常見陷阱

1. **忘記終止條件 `low >= high`**：導致無限遞迴或越界存取。
2. **`i` 初始化錯誤**：Lomuto 分區的 `i` 要從 `low - 1` 開始，不是 `0`（遞迴右半部時 `low != 0`）。
3. **重複元素大量出現時退化**：若輸入全為相同元素，Lomuto 分區會退化到 O(n²)；實務上可改用 3-way partition 或 Hoare partition + 隨機 pivot。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def quick_sort(nums: list[int]) -> list[int]:
    result = list(nums)

    def partition(low: int, high: int) -> int:
        pivot = result[high]
        i = low - 1
        for j in range(low, high):
            if result[j] <= pivot:
                i += 1
                result[i], result[j] = result[j], result[i]
        result[i + 1], result[high] = result[high], result[i + 1]
        return i + 1

    def sort(low: int, high: int) -> None:
        if low >= high:
            return
        pivot_idx = partition(low, high)
        sort(low, pivot_idx - 1)
        sort(pivot_idx + 1, high)

    sort(0, len(result) - 1)
    return result
```

```cpp [C++]
#include <utility>
#include <vector>

int partition(std::vector<int>& nums, int low, int high) {
    int pivot = nums[high];
    int i = low - 1;
    for (int j = low; j < high; ++j) {
        if (nums[j] <= pivot) {
            ++i;
            std::swap(nums[i], nums[j]);
        }
    }
    std::swap(nums[i + 1], nums[high]);
    return i + 1;
}

void quick_sort_range(std::vector<int>& nums, int low, int high) {
    if (low >= high) {
        return;
    }
    int pivot_idx = partition(nums, low, high);
    quick_sort_range(nums, low, pivot_idx - 1);
    quick_sort_range(nums, pivot_idx + 1, high);
}

std::vector<int> quick_sort(std::vector<int> nums) {
    if (!nums.empty()) {
        quick_sort_range(nums, 0, static_cast<int>(nums.size()) - 1);
    }
    return nums;
}
```

:::

## Optional 手寫練習

你可以直接展開下方的網頁練習室（內建 VS Code 風格編輯器、Sample IO 與隱藏測資），或在自己本機的 IDE 練習：

<CodePracticePlayground problem-id="quick-sort" />

```bash
# 本機重置成空白骨架（重刷時使用）
npm run practice:reset -- sorting/quick-sort

# 本機驗證 Python / C++20 實作
npm run test:py:practice -- sorting/quick-sort
npm run test:cpp:practice -- sorting/quick-sort
```
