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
  }
}
