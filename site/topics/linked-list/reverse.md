# Reverse Linked List 鏈結串列原地反轉

## 核心直覺

鏈結串列無法像陣列一樣用索引交換，要原地反轉，只要沿路維護三個指標：`prev`（已反轉好的前一個節點）、`curr`（目前要改指標的節點）、`nxt`（暫存下一個節點）。

每一步固定做四件事：
1. **先存下一個**：`nxt = curr.next`（否則一改指標就斷鏈）
2. **反轉箭頭**：`curr.next = prev`
3. **往前推進**：`prev = curr`、`curr = nxt`

當 `curr` 走到 `None` 時，`prev` 就剛好停在新的頭節點上。

## 互動動畫

<LinkedListVisualizer />

## 什麼時候該想到這招（辨識訊號）

- Reverse Linked List I / II、Reverse Nodes in k-Group。
- 搭配「快慢指標找中點」一起使用：Palindrome Linked List、Reorder List（先找中點 → 反轉後半段 → 交錯合併）。

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 單次線性走訪每個節點 |
| 空間複雜度 | O(1) | 僅使用三個指標變數，不開新節點 |

## 常見陷阱

1. **沒先存 `nxt` 就改 `curr.next`**：會直接遺失後半段串列的位址。
2. **反轉後原頭節點沒有指向 `None`**：若 `prev` 沒有初始化為 `None`，原頭節點會跟第二個節點互相指成環。

## 參考實作（Python / C++）

::: code-group

```python [Python]
class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
```

```cpp [C++]
struct ListNode {
    int val;
    ListNode* next;
};

ListNode* reverse_list(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="reverse-linked-list" />
