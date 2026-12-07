import type { PythonCaseSpec } from './pyodideRunner'

export interface PracticeProblemSpec {
  id: string
  title: string
  summary: string
  topicPath: string
  pythonSkeleton: string
  cppSkeleton: string
  cases: PythonCaseSpec[]
}

export const PRACTICE_PROBLEMS: Record<string, PracticeProblemSpec> = {
  'quick-sort': {
    id: 'quick-sort',
    title: '手寫 Quick Sort',
    summary: '實作 quick_sort(nums)，回傳由小到大排序的新串列（不修改原輸入）。',
    topicPath: 'sorting/quick-sort',
    pythonSkeleton: `def quick_sort(nums: list[int]) -> list[int]:
    """回傳由小到大排序後的新串列（不修改原串列）。"""
    result = list(nums)
    # TODO: 實作 partition 與遞迴排序
    return result
`,
    cppSkeleton: `#include <utility>
#include <vector>

std::vector<int> quick_sort(std::vector<int> nums) {
    // TODO: 實作 Lomuto partition 與遞迴排序
    return nums;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'quick_sort([38, 12, 45, 7, 29])',
        expectedJson: '[7, 12, 29, 38, 45]',
        displayInput: '[38, 12, 45, 7, 29]',
        displayExpected: '[7, 12, 29, 38, 45]'
      },
      {
        name: 'Sample #2',
        callExpr: 'quick_sort([5, 5, 3, 2, 1, 3])',
        expectedJson: '[1, 2, 3, 3, 5, 5]',
        displayInput: '[5, 5, 3, 2, 1, 3]',
        displayExpected: '[1, 2, 3, 3, 5, 5]'
      },
      {
        name: 'Hidden #1（空陣列與單元素）',
        callExpr: '[quick_sort([]), quick_sort([7])]',
        expectedJson: '[[], [7]]',
        hidden: true
      },
      {
        name: 'Hidden #2（負數與零混合）',
        callExpr: 'quick_sort([38, -5, 12, 45, 0, 7, -12, 29])',
        expectedJson: '[-12, -5, 0, 7, 12, 29, 38, 45]',
        hidden: true
      },
      {
        name: 'Hidden #3（完全反序）',
        callExpr: 'quick_sort([9, 7, 5, 3, 1])',
        expectedJson: '[1, 3, 5, 7, 9]',
        hidden: true
      }
    ]
  },

  'two-pointers': {
    id: 'two-pointers',
    title: '手寫 Container With Most Water',
    summary: '實作 max_area(heights)，回傳任意兩根柱子可圍出的最大盛水面積。',
    topicPath: 'arrays/two-pointers',
    pythonSkeleton: `def max_area(heights: list[int]) -> int:
    """使用相向雙指標回傳最大盛水面積。"""
    # TODO: 初始化 left, right 並每次移動較矮的一側
    return 0
`,
    cppSkeleton: `#include <algorithm>
#include <vector>

int max_area(const std::vector<int>& heights) {
    // TODO: 相向雙指標計算最大面積
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])',
        expectedJson: '49',
        displayInput: '[1, 8, 6, 2, 5, 4, 8, 3, 7]',
        displayExpected: '49'
      },
      {
        name: 'Sample #2',
        callExpr: 'max_area([1, 1])',
        expectedJson: '1',
        displayInput: '[1, 1]',
        displayExpected: '1'
      },
      {
        name: 'Hidden #1（雙高峰）',
        callExpr: 'max_area([6, 2, 1, 3, 2, 7])',
        expectedJson: '30',
        hidden: true
      },
      {
        name: 'Hidden #2（嚴格遞增）',
        callExpr: 'max_area([1, 2, 3, 4, 5])',
        expectedJson: '6',
        hidden: true
      }
    ]
  },

  'sliding-window': {
    id: 'sliding-window',
    title: '手寫 Longest Substring Without Repeating Characters',
    summary: '實作 length_of_longest_substring(s)，回傳不含重複字元的最長子字串長度。',
    topicPath: 'arrays/sliding-window',
    pythonSkeleton: `def length_of_longest_substring(s: str) -> int:
    """使用可變長滑動視窗計算最長無重複子字串長度。"""
    # TODO: 維護 left 與 seen 集合
    return 0
`,
    cppSkeleton: `#include <string>
#include <unordered_set>

int length_of_longest_substring(const std::string& s) {
    // TODO: 維護滑動視窗與去重集合
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'length_of_longest_substring("abcabcbb")',
        expectedJson: '3',
        displayInput: '"abcabcbb"',
        displayExpected: '3'
      },
      {
        name: 'Sample #2',
        callExpr: 'length_of_longest_substring("pwwkew")',
        expectedJson: '3',
        displayInput: '"pwwkew"',
        displayExpected: '3'
      },
      {
        name: 'Hidden #1（空字串與單字元重複）',
        callExpr: '[length_of_longest_substring(""), length_of_longest_substring("bbbb")]',
        expectedJson: '[0, 1]',
        hidden: true
      },
      {
        name: 'Hidden #2（dvdf 陷阱）',
        callExpr: 'length_of_longest_substring("dvdf")',
        expectedJson: '3',
        hidden: true
      }
    ]
  },

  'binary-search': {
    id: 'binary-search',
    title: '手寫 Binary Search',
    summary: '實作 binary_search(nums, target)，在遞增陣列中找到目標值並回傳索引，找不到回傳 -1。',
    topicPath: 'arrays/binary-search',
    pythonSkeleton: `def binary_search(nums: list[int], target: int) -> int:
    """在已排序陣列中搜尋 target，找不到回傳 -1。"""
    # TODO: 維護閉區間 [left, right]
    return -1
`,
    cppSkeleton: `#include <vector>

int binary_search(const std::vector<int>& nums, int target) {
    // TODO: 使用 left + (right - left) / 2 避免溢位
    return -1;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'binary_search([-1, 0, 3, 5, 9, 12], 9)',
        expectedJson: '4',
        displayInput: 'nums=[-1,0,3,5,9,12], target=9',
        displayExpected: '4'
      },
      {
        name: 'Sample #2',
        callExpr: 'binary_search([-1, 0, 3, 5, 9, 12], 2)',
        expectedJson: '-1',
        displayInput: 'nums=[-1,0,3,5,9,12], target=2',
        displayExpected: '-1'
      },
      {
        name: 'Hidden #1（空陣列與單元素邊界）',
        callExpr: '[binary_search([], 5), binary_search([5], 5), binary_search([5], 1)]',
        expectedJson: '[-1, 0, -1]',
        hidden: true
      },
      {
        name: 'Hidden #2（頭尾端點命中）',
        callExpr: '[binary_search([2, 5, 8, 12, 16], 2), binary_search([2, 5, 8, 12, 16], 16)]',
        expectedJson: '[0, 4]',
        hidden: true
      }
    ]
  },

  'monotonic-stack': {
    id: 'monotonic-stack',
    title: '手寫 Daily Temperatures',
    summary: '實作 daily_temperatures(temps)，回傳每天需要等幾天才會遇到更高溫度（沒有則為 0）。',
    topicPath: 'arrays/monotonic-stack',
    pythonSkeleton: `def daily_temperatures(temps: list[int]) -> list[int]:
    """使用單調遞減堆疊回傳等待升溫天數陣列。"""
    # TODO: 堆疊存尚未等到升溫的日期索引
    return [0] * len(temps)
`,
    cppSkeleton: `#include <stack>
#include <vector>

std::vector<int> daily_temperatures(const std::vector<int>& temps) {
    // TODO: 單調遞減堆疊解題
    return std::vector<int>(temps.size(), 0);
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73])',
        expectedJson: '[1, 1, 4, 2, 1, 1, 0, 0]',
        displayInput: '[73, 74, 75, 71, 69, 72, 76, 73]',
        displayExpected: '[1, 1, 4, 2, 1, 1, 0, 0]'
      },
      {
        name: 'Sample #2',
        callExpr: 'daily_temperatures([30, 40, 50, 60])',
        expectedJson: '[1, 1, 1, 0]',
        displayInput: '[30, 40, 50, 60]',
        displayExpected: '[1, 1, 1, 0]'
      },
      {
        name: 'Hidden #1（嚴格降溫與相同溫度）',
        callExpr: '[daily_temperatures([80, 75, 70]), daily_temperatures([70, 70, 71])]',
        expectedJson: '[[0, 0, 0], [2, 1, 0]]',
        hidden: true
      }
    ]
  },

  'reverse-linked-list': {
    id: 'reverse-linked-list',
    title: '手寫 Reverse Linked List',
    summary: '實作 reverse_list(head)，原地反轉單向鏈結串列並回傳新的頭節點。',
    topicPath: 'linked-list/reverse',
    pythonSkeleton: `class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def reverse_list(head: ListNode | None) -> ListNode | None:
    """使用 prev / curr / nxt 三指標原地反轉鏈結串列。"""
    # TODO: 迭代反轉指標
    return head
`,
    cppSkeleton: `struct ListNode {
    int val;
    ListNode* next;
};

ListNode* reverse_list(ListNode* head) {
    // TODO: prev / curr / nxt 原地反轉
    return head;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: `(lambda vals: (lambda h: (lambda r: (out := []) or [out.append(n.val) for n in iter(lambda: None, 0) if False] or (lambda cur: (res := []) or [res.append(cur.val) or (cur := cur.next) for _ in range(100) if cur is not None] and res)(r))(reverse_list(h)))((lambda arr: (dummy := ListNode(0), tail := dummy) and [setattr(tail, 'next', ListNode(v)) or (tail := tail.next) for v in arr] and dummy.next)(vals)))([1, 2, 3, 4])`,
        expectedJson: '[4, 3, 2, 1]',
        displayInput: '1 -> 2 -> 3 -> 4',
        displayExpected: '4 -> 3 -> 2 -> 1'
      },
      {
        name: 'Hidden #1（空串列與單節點）',
        callExpr: '[reverse_list(None) is None, reverse_list(ListNode(9)).val]',
        expectedJson: '[true, 9]',
        hidden: true
      }
    ]
  },

  'graph-dfs': {
    id: 'graph-dfs',
    title: '手寫建圖 + Graph DFS',
    summary: '實作 dfs_traversal(num_nodes, edges, start, directed=False)，鄰居由小到大走訪並回傳順序。',
    topicPath: 'graph/dfs',
    pythonSkeleton: `def dfs_traversal(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
    directed: bool = False,
) -> list[int]:
    """建立鄰接表（鄰居由小到大排序）並從 start 執行 DFS。"""
    # TODO: 建圖 + visited + 遞迴走訪
    return []
`,
    cppSkeleton: `#include <algorithm>
#include <utility>
#include <vector>

std::vector<int> dfs_traversal(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start,
    bool directed = false
) {
    // TODO: 建圖 + visited + 遞迴走訪
    return {};
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'dfs_traversal(6, [(0,1),(0,2),(1,3),(1,4),(2,5),(4,5)], 0)',
        expectedJson: '[0, 1, 3, 4, 5, 2]',
        displayInput: 'n=6, edges=[(0,1),(0,2),(1,3),(1,4),(2,5),(4,5)], start=0',
        displayExpected: '[0, 1, 3, 4, 5, 2]'
      },
      {
        name: 'Sample #2（有向圖）',
        callExpr: 'dfs_traversal(4, [(0,1),(1,2),(2,0)], 1, True)',
        expectedJson: '[1, 2, 0]',
        displayInput: 'n=4, edges=[(0,1),(1,2),(2,0)], start=1, directed=True',
        displayExpected: '[1, 2, 0]'
      },
      {
        name: 'Hidden #1（孤立節點與越界）',
        callExpr: '[dfs_traversal(4, [(0,1)], 3), dfs_traversal(3, [(0,1)], 5)]',
        expectedJson: '[[3], []]',
        hidden: true
      }
    ]
  },

  'graph-bfs': {
    id: 'graph-bfs',
    title: '手寫 Graph BFS 最短路徑',
    summary: '實作 shortest_distances(num_nodes, edges, start)，用 BFS 回傳從 start 到各節點的最短步數（不可達填 -1）。',
    topicPath: 'graph/bfs',
    pythonSkeleton: `from collections import deque

def shortest_distances(
    num_nodes: int,
    edges: list[tuple[int, int]],
    start: int,
) -> list[int]:
    """用 BFS 計算無權無向圖中 start 到各節點的最短步數（不可達回傳 -1）。"""
    # TODO: 建圖 + deque + dist 陣列
    return [-1] * num_nodes
`,
    cppSkeleton: `#include <queue>
#include <utility>
#include <vector>

std::vector<int> shortest_distances(
    int num_nodes,
    const std::vector<std::pair<int, int>>& edges,
    int start
) {
    // TODO: 建圖 + queue + dist 陣列
    return std::vector<int>(num_nodes, -1);
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'shortest_distances(6, [(0,1),(0,2),(1,3),(1,4),(2,5),(4,5)], 0)',
        expectedJson: '[0, 1, 1, 2, 2, 2]',
        displayInput: 'n=6, edges=[(0,1),(0,2),(1,3),(1,4),(2,5),(4,5)], start=0',
        displayExpected: '[0, 1, 1, 2, 2, 2]'
      },
      {
        name: 'Hidden #1（非連通節點回傳 -1）',
        callExpr: 'shortest_distances(4, [(0,1),(1,2)], 0)',
        expectedJson: '[0, 1, 2, -1]',
        hidden: true
      }
    ]
  },

  'dp-lcs': {
    id: 'dp-lcs',
    title: '手寫 2D DP — Longest Common Subsequence',
    summary: '實作 longest_common_subsequence(text1, text2)，回傳兩個字串的最長共同子序列長度。',
    topicPath: 'dp/lcs',
    pythonSkeleton: `def longest_common_subsequence(text1: str, text2: str) -> int:
    """使用 2D DP 表格計算最長共同子序列長度。"""
    # TODO: 建立 (m+1) x (n+1) 表格並依轉移方程填值
    return 0
`,
    cppSkeleton: `#include <algorithm>
#include <string>
#include <vector>

int longest_common_subsequence(const std::string& text1, const std::string& text2) {
    // TODO: 2D DP 表格填值
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'longest_common_subsequence("abcde", "ace")',
        expectedJson: '3',
        displayInput: 'text1="abcde", text2="ace"',
        displayExpected: '3'
      },
      {
        name: 'Sample #2',
        callExpr: 'longest_common_subsequence("abc", "def")',
        expectedJson: '0',
        displayInput: 'text1="abc", text2="def"',
        displayExpected: '0'
      },
      {
        name: 'Hidden #1（空字串與相同字串）',
        callExpr: '[longest_common_subsequence("", "abc"), longest_common_subsequence("aggtab", "gxtxayb")]',
        expectedJson: '[0, 4]',
        hidden: true
      }
    ]
  },

  subsets: {
    id: 'subsets',
    title: '手寫 Backtracking — Subsets',
    summary: '實作 subsets(nums)，回傳所有不重複子集（元素各自排序，結果依字典序排序以便比對）。',
    topicPath: 'backtracking/subsets',
    pythonSkeleton: `def subsets(nums: list[int]) -> list[list[int]]:
    """使用回溯法回傳所有子集。"""
    res: list[list[int]] = []
    path: list[int] = []
    # TODO: 選 / 不選兩條分支 + path.pop() 回溯
    return sorted(res)
`,
    cppSkeleton: `#include <vector>

std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
    // TODO: 決策樹回溯收集所有子集
    return {};
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'sorted(subsets([1, 2]))',
        expectedJson: '[[], [1], [1, 2], [2]]',
        displayInput: '[1, 2]',
        displayExpected: '[[], [1], [1, 2], [2]]'
      },
      {
        name: 'Hidden #1（3 元素與空陣列）',
        callExpr: '[len(subsets([1, 2, 3])), subsets([])]',
        expectedJson: '[8, [[]]]',
        hidden: true
      }
    ]
  },

  'binary-tree-inorder': {
    id: 'binary-tree-inorder',
    title: '手寫 Binary Tree Inorder Traversal',
    summary: '實作 inorder_traversal(root)，回傳二元樹的中序走訪（左 → 根 → 右）節點值陣列。',
    topicPath: 'trees/binary-tree-dfs',
    pythonSkeleton: `class TreeNode:
    def __init__(self, val: int = 0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def inorder_traversal(root: TreeNode | None) -> list[int]:
    """回傳中序走訪順序（左 → 根 → 右）。"""
    # TODO: 遞迴或顯式堆疊走訪
    return []
`,
    cppSkeleton: `#include <vector>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};

std::vector<int> inorder_traversal(TreeNode* root) {
    // TODO: 中序走訪
    return {};
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'inorder_traversal(TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6)))',
        expectedJson: '[1, 2, 3, 4, 6]',
        displayInput: 'BST [4, 2, 6, 1, 3]',
        displayExpected: '[1, 2, 3, 4, 6]'
      },
      {
        name: 'Hidden #1（空樹與單節點）',
        callExpr: '[inorder_traversal(None), inorder_traversal(TreeNode(9))]',
        expectedJson: '[[], [9]]',
        hidden: true
      }
    ]
  },

  'kth-largest': {
    id: 'kth-largest',
    title: '手寫 Min-Heap — Kth Largest Element',
    summary: '使用 heapq 維護大小為 k 的 Min-Heap，實作 find_kth_largest(nums, k) 回傳第 k 大元素。',
    topicPath: 'heap/binary-heap',
    pythonSkeleton: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    """使用大小為 k 的 Min-Heap 回傳陣列中第 k 大的元素。"""
    # TODO: 維持 heap 長度不超過 k，最後回傳 heap[0]
    return 0
`,
    cppSkeleton: `#include <queue>
#include <vector>

int find_kth_largest(const std::vector<int>& nums, int k) {
    // TODO: std::priority_queue<int, std::vector<int>, std::greater<int>>
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'find_kth_largest([3, 2, 1, 5, 6, 4], 2)',
        expectedJson: '5',
        displayInput: 'nums=[3,2,1,5,6,4], k=2',
        displayExpected: '5'
      },
      {
        name: 'Hidden #1（含重複值與 k=1）',
        callExpr: '[find_kth_largest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), find_kth_largest([7], 1)]',
        expectedJson: '[4, 7]',
        hidden: true
      }
    ]
  },

  'union-find': {
    id: 'union-find',
    title: '手寫 Union-Find — 計算連通分量數',
    summary: '實作 count_components(n, edges)，用並查集回傳無向圖的連通分量數量。',
    topicPath: 'graph/union-find',
    pythonSkeleton: `def count_components(n: int, edges: list[tuple[int, int]]) -> int:
    """使用 Union-Find 回傳連通分量數量。"""
    parent = list(range(n))
    # TODO: 實作 find（路徑壓縮）與 union，合併成功時元件數減 1
    return n
`,
    cppSkeleton: `#include <utility>
#include <vector>

int count_components(int n, const std::vector<std::pair<int, int>>& edges) {
    // TODO: Union-Find 計算連通分量數
    return n;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'count_components(5, [(0, 1), (1, 2), (3, 4)])',
        expectedJson: '2',
        displayInput: 'n=5, edges=[(0,1),(1,2),(3,4)]',
        displayExpected: '2'
      },
      {
        name: 'Hidden #1（含成環邊與全連通）',
        callExpr: '[count_components(4, [(0,1),(1,2),(2,0)]), count_components(3, [(0,1),(1,2)])]',
        expectedJson: '[2, 1]',
        hidden: true
      }
    ]
  },

  dijkstra: {
    id: 'dijkstra',
    title: '手寫 Dijkstra 最短路徑',
    summary: '實作 dijkstra(n, edges, start)，edges 為 (u, v, w) 非負權有向邊，回傳到各點最短距離（不可達回傳 -1）。',
    topicPath: 'graph/dijkstra',
    pythonSkeleton: `import heapq

def dijkstra(
    n: int,
    edges: list[tuple[int, int, int]],
    start: int,
) -> list[int]:
    """回傳 start 到 0..n-1 的最短距離，不可達填 -1。"""
    # TODO: 建加權鄰接表 + heapq 鬆弛
    return [-1] * n
`,
    cppSkeleton: `#include <queue>
#include <tuple>
#include <vector>

std::vector<int> dijkstra(
    int n,
    const std::vector<std::tuple<int, int, int>>& edges,
    int start
) {
    // TODO: 建加權鄰接表 + Min-Heap 鬆弛
    return std::vector<int>(n, -1);
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'dijkstra(4, [(0,1,4),(0,2,1),(2,1,2),(1,3,1),(2,3,5)], 0)',
        expectedJson: '[0, 3, 1, 4]',
        displayInput: 'n=4, edges=[(0,1,4),(0,2,1),(2,1,2),(1,3,1),(2,3,5)], start=0',
        displayExpected: '[0, 3, 1, 4]'
      },
      {
        name: 'Hidden #1（不可達節點回傳 -1）',
        callExpr: 'dijkstra(4, [(0,1,2),(1,2,3)], 0)',
        expectedJson: '[0, 2, 5, -1]',
        hidden: true
      }
    ]
  },

  'topological-sort': {
    id: 'topological-sort',
    title: '手寫 Kahn\'s BFS — Course Schedule',
    summary: '實作 can_finish(num_courses, prerequisites)，判斷是否能修完所有課程（有環回傳 False）。',
    topicPath: 'graph/topological-sort',
    pythonSkeleton: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[tuple[int, int]]) -> bool:
    """prerequisites 中的 (a, b) 代表修 a 前必須先修 b。"""
    # TODO: 計算 indegree + Kahn's BFS，最後判斷完成數 == num_courses
    return False
`,
    cppSkeleton: `#include <queue>
#include <utility>
#include <vector>

bool can_finish(int num_courses, const std::vector<std::pair<int, int>>& prerequisites) {
    // TODO: Kahn's BFS 判環
    return false;
}
`,
    cases: [
      {
        name: 'Sample #1（可修完）',
        callExpr: 'can_finish(4, [(1, 0), (2, 0), (3, 1), (3, 2)])',
        expectedJson: 'true',
        displayInput: 'n=4, prereqs=[(1,0),(2,0),(3,1),(3,2)]',
        displayExpected: 'True'
      },
      {
        name: 'Sample #2（有環）',
        callExpr: 'can_finish(2, [(1, 0), (0, 1)])',
        expectedJson: 'false',
        displayInput: 'n=2, prereqs=[(1,0),(0,1)]',
        displayExpected: 'False'
      },
      {
        name: 'Hidden #1（無前置條件）',
        callExpr: 'can_finish(3, [])',
        expectedJson: 'true',
        hidden: true
      }
    ]
  },

  trie: {
    id: 'trie',
    title: '手寫 Implement Trie',
    summary: '完成 Trie 類別的 insert、search 與 starts_with 方法。',
    topicPath: 'tries/trie',
    pythonSkeleton: `class Trie:
    def __init__(self) -> None:
        self.root: dict = {}

    def insert(self, word: str) -> None:
        # TODO: 逐字元建立巢狀 dict 並標記結尾 '#'
        pass

    def search(self, word: str) -> bool:
        # TODO: 檢查完整單字是否存在
        return False

    def starts_with(self, prefix: str) -> bool:
        # TODO: 檢查前綴是否存在
        return False
`,
    cppSkeleton: `#include <string>
#include <unordered_map>

class Trie {
public:
    void insert(const std::string& word) {}
    bool search(const std::string& word) const { return false; }
    bool starts_with(const std::string& prefix) const { return false; }
};
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: '(lambda t: (t.insert("apple"), [t.search("apple"), t.search("app"), t.starts_with("app")])[1])(Trie())',
        expectedJson: '[true, false, true]',
        displayInput: 'insert("apple") → search("apple"), search("app"), starts_with("app")',
        displayExpected: '[True, False, True]'
      },
      {
        name: 'Hidden #1（再插入 "app" 後查詢）',
        callExpr: '(lambda t: (t.insert("apple"), t.insert("app"), [t.search("app"), t.starts_with("ba")])[2])(Trie())',
        expectedJson: '[true, false]',
        hidden: true
      }
    ]
  },

  'coin-change': {
    id: 'coin-change',
    title: '手寫 1-D DP — Coin Change',
    summary: '實作 coin_change(coins, amount)，回傳湊出 amount 的最少硬幣數，無解回傳 -1。',
    topicPath: 'dp/coin-change',
    pythonSkeleton: `def coin_change(coins: list[int], amount: int) -> int:
    """使用 1-D DP 計算湊出 amount 的最少硬幣數。"""
    # TODO: 初始化 dp[0] = 0，逐步推導 dp[1..amount]
    return -1
`,
    cppSkeleton: `#include <algorithm>
#include <vector>

int coin_change(const std::vector<int>& coins, int amount) {
    // TODO: 1-D DP
    return -1;
}
`,
    cases: [
      {
        name: 'Sample #1（破解貪心）',
        callExpr: 'coin_change([1, 3, 4], 6)',
        expectedJson: '2',
        displayInput: 'coins=[1, 3, 4], amount=6',
        displayExpected: '2'
      },
      {
        name: 'Sample #2（無解）',
        callExpr: 'coin_change([2], 3)',
        expectedJson: '-1',
        displayInput: 'coins=[2], amount=3',
        displayExpected: '-1'
      },
      {
        name: 'Hidden #1（amount=0 與經典 [1,2,5]）',
        callExpr: '[coin_change([1, 2, 5], 0), coin_change([1, 2, 5], 11)]',
        expectedJson: '[0, 3]',
        hidden: true
      }
    ]
  },

  'merge-intervals': {
    id: 'merge-intervals',
    title: '手寫 Merge Intervals',
    summary: '實作 merge_intervals(intervals)，將所有重疊區間合併並依起點排序回傳。',
    topicPath: 'intervals/merge-intervals',
    pythonSkeleton: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    """排序並合併重疊區間。"""
    # TODO: 依起點排序，逐一比對 start <= merged[-1][1]
    return []
`,
    cppSkeleton: `#include <algorithm>
#include <vector>

std::vector<std::vector<int>> merge_intervals(std::vector<std::vector<int>> intervals) {
    // TODO: 排序並合併重疊區間
    return {};
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'merge_intervals([[1, 3], [8, 10], [2, 6], [15, 18]])',
        expectedJson: '[[1, 6], [8, 10], [15, 18]]',
        displayInput: '[[1,3], [8,10], [2,6], [15,18]]',
        displayExpected: '[[1,6], [8,10], [15,18]]'
      },
      {
        name: 'Hidden #1（完全包覆與邊界相接）',
        callExpr: 'merge_intervals([[1, 10], [2, 5], [10, 12]])',
        expectedJson: '[[1, 12]]',
        hidden: true
      }
    ]
  },

  'linked-list-cycle': {
    id: 'linked-list-cycle',
    title: '手寫 Floyd 快慢指標判環',
    summary: '實作 has_cycle(head)，使用 O(1) 空間的快慢指標判斷鏈結串列是否有環。',
    topicPath: 'linked-list/cycle',
    pythonSkeleton: `class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def has_cycle(head: ListNode | None) -> bool:
    """使用 slow / fast 快慢指標判斷是否有環。"""
    # TODO: while fast and fast.next: ...
    return False
`,
    cppSkeleton: `struct ListNode {
    int val;
    ListNode* next;
};

bool has_cycle(ListNode* head) {
    // TODO: slow / fast 快慢指標判環
    return false;
}
`,
    cases: [
      {
        name: 'Sample #1（有環）',
        callExpr: '(lambda a, b, c: (setattr(a, "next", b), setattr(b, "next", c), setattr(c, "next", b), has_cycle(a))[3])(ListNode(1), ListNode(2), ListNode(3))',
        expectedJson: 'true',
        displayInput: '1 -> 2 -> 3 -> (回指 2)',
        displayExpected: 'True'
      },
      {
        name: 'Sample #2（無環）',
        callExpr: 'has_cycle(ListNode(1, ListNode(2, ListNode(3))))',
        expectedJson: 'false',
        displayInput: '1 -> 2 -> 3 -> None',
        displayExpected: 'False'
      },
      {
        name: 'Hidden #1（空串列與單節點自環）',
        callExpr: '[has_cycle(None), (lambda x: (setattr(x, "next", x), has_cycle(x))[1])(ListNode(9))]',
        expectedJson: '[false, true]',
        hidden: true
      }
    ]
  },

  'two-sum': {
    id: 'two-sum',
    title: '手寫 Hash Map — Two Sum',
    summary: '實作 two_sum(nums, target)，回傳總和等於 target 的兩個索引 [i, j]。',
    topicPath: 'arrays/hash-map',
    pythonSkeleton: `def two_sum(nums: list[int], target: int) -> list[int]:
    """使用雜湊表一次遍歷找到兩數索引。"""
    # TODO: 維護 seen = {}，每次查找 target - num
    return []
`,
    cppSkeleton: `#include <unordered_map>
#include <vector>

std::vector<int> two_sum(const std::vector<int>& nums, int target) {
    // TODO: unordered_map 查找補數
    return {};
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'two_sum([2, 7, 11, 15], 9)',
        expectedJson: '[0, 1]',
        displayInput: 'nums=[2, 7, 11, 15], target=9',
        displayExpected: '[0, 1]'
      },
      {
        name: 'Hidden #1（相同數值與負數）',
        callExpr: '[two_sum([3, 3], 6), two_sum([-3, 4, 3, 90], 0)]',
        expectedJson: '[[0, 1], [0, 2]]',
        hidden: true
      }
    ]
  },

  'product-except-self': {
    id: 'product-except-self',
    title: '手寫 Product of Array Except Self',
    summary: '不使用除法，實作 product_except_self(nums) 回傳除了自己以外的其餘元素乘積。',
    topicPath: 'arrays/prefix-product',
    pythonSkeleton: `def product_except_self(nums: list[int]) -> list[int]:
    """兩趟掃描（前綴積 + 後綴積），不使用除法。"""
    # TODO: 左到右填前綴，右到左乘後綴
    return [1] * len(nums)
`,
    cppSkeleton: `#include <vector>

std::vector<int> product_except_self(const std::vector<int>& nums) {
    // TODO: 前綴積 × 後綴積
    return std::vector<int>(nums.size(), 1);
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'product_except_self([1, 2, 3, 4])',
        expectedJson: '[24, 12, 8, 6]',
        displayInput: '[1, 2, 3, 4]',
        displayExpected: '[24, 12, 8, 6]'
      },
      {
        name: 'Hidden #1（含單個 0 與兩個 0）',
        callExpr: '[product_except_self([-1, 1, 0, -3, 3]), product_except_self([0, 0, 2])]',
        expectedJson: '[[0, 0, 9, 0, 0], [0, 0, 0]]',
        hidden: true
      }
    ]
  },

  'lru-cache': {
    id: 'lru-cache',
    title: '手寫 LRU Cache',
    summary: '實作 LRUCache(capacity) 的 get(key) 與 put(key, value)，兩者皆需 O(1)（Python 可用 OrderedDict 或自寫雙向鏈結串列）。',
    topicPath: 'linked-list/lru-cache',
    pythonSkeleton: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.cap = capacity
        self.cache: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        # TODO: 若存在則 move_to_end 並回傳值，否則回傳 -1
        return -1

    def put(self, key: int, value: int) -> None:
        # TODO: 更新並移至最新，超容時 popitem(last=False) 淘汰最舊
        pass
`,
    cppSkeleton: `#include <list>
#include <unordered_map>

class LRUCache {
public:
    explicit LRUCache(int capacity) : cap_(capacity) {}
    int get(int key) { (void)key; return -1; }
    void put(int key, int value) { (void)key; (void)value; }
private:
    int cap_;
};
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: '(lambda c: (c.put(1, 1), c.put(2, 2), r1 := c.get(1), c.put(3, 3), r2 := c.get(2), [r1, r2])[5])(LRUCache(2))',
        expectedJson: '[1, -1]',
        displayInput: 'cap=2: put(1,1), put(2,2), get(1), put(3,3), get(2)',
        displayExpected: '[1, -1]'
      },
      {
        name: 'Hidden #1（更新既有 key 不觸發淘汰）',
        callExpr: '(lambda c: (c.put(1, 10), c.put(2, 20), c.put(1, 99), c.put(3, 30), [c.get(1), c.get(2), c.get(3)])[4])(LRUCache(2))',
        expectedJson: '[99, -1, 30]',
        hidden: true
      }
    ]
  },

  'max-subarray': {
    id: 'max-subarray',
    title: '手寫 Kadane — Maximum Subarray',
    summary: '實作 max_subarray(nums)，回傳連續子陣列的最大總和。',
    topicPath: 'greedy/kadane',
    pythonSkeleton: `def max_subarray(nums: list[int]) -> int:
    """使用 Kadane 演算法求最大連續子陣列總和。"""
    # TODO: curr = max(num, curr + num)
    return 0
`,
    cppSkeleton: `#include <algorithm>
#include <vector>

int max_subarray(const std::vector<int>& nums) {
    // TODO: Kadane 演算法
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])',
        expectedJson: '6',
        displayInput: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        displayExpected: '6'
      },
      {
        name: 'Hidden #1（全負數與單元素）',
        callExpr: '[max_subarray([-5, -2, -8, -1, -4]), max_subarray([-7])]',
        expectedJson: '[-1, -7]',
        hidden: true
      }
    ]
  },

  'single-number': {
    id: 'single-number',
    title: '手寫 Bit Manipulation — Single Number',
    summary: '實作 single_number(nums)，陣列中除了一個數字只出現一次外，其餘皆出現兩次，請用 O(1) 空間找出落單的數字。',
    topicPath: 'math-bit/bit-xor',
    pythonSkeleton: `def single_number(nums: list[int]) -> int:
    """使用 XOR 逐一抵銷成對數字。"""
    # TODO: acc ^= num
    return 0
`,
    cppSkeleton: `#include <vector>

int single_number(const std::vector<int>& nums) {
    // TODO: XOR 累積消去
    return 0;
}
`,
    cases: [
      {
        name: 'Sample #1',
        callExpr: 'single_number([4, 1, 2, 1, 2])',
        expectedJson: '4',
        displayInput: '[4, 1, 2, 1, 2]',
        displayExpected: '4'
      },
      {
        name: 'Hidden #1（含負數與單元素）',
        callExpr: '[single_number([-1, 5, -1]), single_number([99])]',
        expectedJson: '[5, 99]',
        hidden: true
      }
    ]
  }
}
