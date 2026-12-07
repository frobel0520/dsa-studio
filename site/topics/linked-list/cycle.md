# Floyd 快慢指標判環（Tortoise & Hare）

## 核心直覺

判斷鏈結串列有沒有環，直覺做法是用 `visited` HashSet 記錄走過的節點（空間 O(n)）。
但用 **Floyd 快慢指標**可以把空間壓到 **O(1)**：

- `slow`（烏龜）每次走 **1 步**
- `fast`（兔子）每次走 **2 步**

如果沒有環，`fast` 一定會先碰到 `None` 結束；如果**有環**，一旦兩者都進到環裡，兔子每輪比烏龜多前進 1 格，相對距離每步少 1，**保證一定會在環內某個節點相遇**（不會跳過彼此）！

## 互動動畫

切換「有環」與「無環」觀察烏龜 `slow` 與兔子 `fast` 的追逐過程：

<FloydCycleVisualizer />

## 什麼時候該想到這招（辨識訊號）

- Linked List Cycle I & II（找環入口）、Find the Duplicate Number（把陣列值當 next 指標做 O(1) 空間找重複數）。
- 找鏈結串列正中央節點（`fast` 走到底時，`slow` 剛好在中點：Palindrome Linked List / Reorder List）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 進入環後最多繞一圈就會相遇 |
| 空間複雜度 | O(1) | 只需兩個指標，不用 HashSet |

## 常見陷阱

1. **迴圈條件少寫 `fast.next`**：寫 `while fast:` 卻取 `fast.next.next` 會在無環串列的最後一個節點拋出空指標錯誤！務必寫 `while fast and fast.next:`。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def has_cycle(head) -> bool:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

```cpp [C++]
struct ListNode {
    int val;
    ListNode* next;
};

bool has_cycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="linked-list-cycle" />
