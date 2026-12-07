# LRU Cache（Doubly Linked List + HashMap）

## 核心直覺

**LRU（Least Recently Used）快取**要求 `get(key)` 與 `put(key, val)` 都必須是 **O(1)**：
- 只用 **HashMap**：查詢 O(1)，但不知道哪個 key 最久沒被用。
- 只用 **雙向鏈結串列（DLL）**：把節點抽出來移到最前或刪除尾端都是 O(1)，但找 key 要 O(n)。

把兩者合體就無敵了：
- **HashMap**：`key → 雙向鏈結串列節點指標`（O(1) 定位）
- **雙向鏈結串列**：左端放最新使用（MRU）、右端放最久未用（LRU），每次存取或更新都把節點拉到最左端，容量超標就直接踢掉最右端！

## 互動動畫

觀察 `get(A)` 把 `A` 拉到最左側後，接下來 `put(D)` 淘汰的就變成 `B` 而不是 `A`：

<LruCacheVisualizer />

## 複雜度分析

| 操作 | 時間複雜度 | 空間複雜度 |
|---|---|---|
| `get` / `put` | O(1) | O(capacity) |

## 常見陷阱

1. **用單向鏈結串列**：刪除中間節點需要前一個節點的指標，必須用**雙向鏈結串列**才能 O(1) 拔除。
2. **`put` 更新已存在的 key 卻忘記移到最新**：更新值同時也算「最近使用」，必須同步移到 MRU 端，而且總數不增加（不應誤觸淘汰）。

## 參考實作（Python / C++）

::: code-group

```python [Python]
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.cap = capacity
        self.cache: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)
```

```cpp [C++]
#include <list>
#include <unordered_map>
#include <utility>

class LRUCache {
    int cap_;
    std::list<std::pair<int, int>> dll_;
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> map_;

public:
    explicit LRUCache(int capacity) : cap_(capacity) {}

    int get(int key) {
        auto it = map_.find(key);
        if (it == map_.end()) return -1;
        dll_.splice(dll_.begin(), dll_, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        if (auto it = map_.find(key); it != map_.end()) {
            it->second->second = value;
            dll_.splice(dll_.begin(), dll_, it->second);
            return;
        }
        if (static_cast<int>(dll_.size()) == cap_) {
            map_.erase(dll_.back().first);
            dll_.pop_back();
        }
        dll_.emplace_front(key, value);
        map_[key] = dll_.begin();
    }
};
```

:::

## Optional 手寫練習

<CodePracticePlayground problem-id="lru-cache" />
