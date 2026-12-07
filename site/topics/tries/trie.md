# Trie 前綴樹（Prefix Tree）

## 核心直覺

Trie 是專為**字串集合與前綴查詢（Autocomplete）**設計的樹狀結構：
- 每一條邊代表一個字元，相同前綴的單字（例如 `"app"` 與 `"apple"`）**共用前面相同的路徑**。
- 每個節點只要存兩個東西：**子節點對照表 `children`** 與布林旗標 **`is_end`**（代表是否剛好有單字在這裡結束）。

有了 Trie，不管字典裡有 100 萬個單字，查一個長度為 L 的單字或前綴都只要 **O(L)**，與字典總數無關！

## 互動動畫

按下 **播放** 觀察 `"app"`、`"apple"`、`"bat"` 插入時如何共用前綴並標記 `is_end` 雙圈：

<TrieVisualizer />

## 什麼時候該想到這招（辨識訊號）

- 自動補全（Autocomplete）、拼字檢查、前綴比對 `startsWith(prefix)`。
- 搭配回溯法剪枝（Word Search II）：一旦棋盤走出的前綴不在 Trie 裡，立刻整支剪掉！

## 複雜度分析

| 操作 | 時間複雜度 | 空間複雜度 |
|---|---|---|
| `insert` / `search` / `startsWith` | O(L)（L 為單字長度） | 最壞 O(總字元數) |

## 常見陷阱

1. **混淆 `search` 與 `startsWith`**：走完字串路徑後，`startsWith` 直接回傳 `True`；`search` 必須確認該節點有 `is_end == True`（否則只插 `"apple"` 時查 `"app"` 會誤判存在）。

## 參考實作（Python / C++）

::: code-group

```python [Python]
class Trie:
    def __init__(self) -> None:
        self.root: dict = {}

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True

    def search(self, word: str) -> bool:
        node = self.root
        for ch in word:
            if ch not in node:
                return False
            node = node[ch]
        return "#" in node

    def starts_with(self, prefix: str) -> bool:
        node = self.root
        for ch in prefix:
            if ch not in node:
                return False
            node = node[ch]
        return True
```

```cpp [C++]
#include <memory>
#include <string>
#include <unordered_map>

class Trie {
    struct Node {
        std::unordered_map<char, std::unique_ptr<Node>> children;
        bool is_end = false;
    };
    Node root_;

public:
    void insert(const std::string& word) {
        Node* curr = &root_;
        for (char ch : word) {
            if (!curr->children.count(ch)) {
                curr->children[ch] = std::make_unique<Node>();
            }
            curr = curr->children[ch].get();
        }
        curr->is_end = true;
    }

    bool search(const std::string& word) const {
        const Node* curr = &root_;
        for (char ch : word) {
            auto it = curr->children.find(ch);
            if (it == curr->children.end()) return false;
            curr = it->second.get();
        }
        return curr->is_end;
    }

    bool starts_with(const std::string& prefix) const {
        const Node* curr = &root_;
        for (char ch : prefix) {
            auto it = curr->children.find(ch);
            if (it == curr->children.end()) return false;
            curr = it->second.get();
        }
        return true;
    }
};
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="trie" />
