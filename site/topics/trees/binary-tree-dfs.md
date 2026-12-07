# Binary Tree DFS（前／中／後序走訪）

## 核心直覺

二元樹的 DFS 其實**三種走訪的程式碼結構幾乎完全一樣**，唯一差別只在「**什麼時候處理目前節點自己**」：

- **Preorder（前序：根 → 左 → 右）**：剛進節點就做事。適合「由上往下傳資訊」、複製／序列化樹。
- **Inorder（中序：左 → 根 → 右）**：左子樹跑完才做事。對 **BST（二元搜尋樹）** 跑 Inorder，輸出一定**嚴格由小到大排序**！
- **Postorder（後序：左 → 右 → 根）**：左右子樹都算完回傳後才做事。適合「由下往上彙整資訊」（求樹高、直徑 Diameter、檢查是否平衡、刪除整棵樹）。

## 互動動畫

試著切換上方三顆按鈕（Preorder / Inorder / Postorder）並播放，觀察同一棵二元搜尋樹的輸出順序變化：

<BinaryTreeVisualizer />

## 複雜度分析

| 項目 | 複雜度 | 說明 |
|---|---|---|
| 時間複雜度 | O(n) | 每個節點剛好拜訪一次 |
| 空間複雜度 | O(h) | 遞迴堆疊深度為樹高 h（平衡樹 O(log n)，退化成鏈時 O(n)） |

## 常見陷阱

1. **沒先檢查 `if not node: return`**：遇到空子節點直接取 `node.val` 造成 `AttributeError` 或空指標解參考。
2. **把回傳值算在錯的順序**：像求「最大深度」或「直徑」必須先拿到左右子樹結果再算（Postorder）。

## 參考實作（Python / C++）

::: code-group

```python [Python]
def inorder_traversal(root) -> list[int]:
    output: list[int] = []

    def dfs(node) -> None:
        if node is None:
            return
        dfs(node.left)
        output.append(node.val)
        dfs(node.right)

    dfs(root)
    return output
```

```cpp [C++]
#include <vector>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};

void dfs(TreeNode* node, std::vector<int>& out) {
    if (node == nullptr) return;
    dfs(node->left, out);
    out.push_back(node->val);
    dfs(node->right, out);
}

std::vector<int> inorder_traversal(TreeNode* root) {
    std::vector<int> out;
    dfs(root, out);
    return out;
}
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="binary-tree-inorder" />
