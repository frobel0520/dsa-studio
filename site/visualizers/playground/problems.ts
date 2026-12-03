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
        name: 'Hidden #1（孤立節點）',
        callExpr: 'dfs_traversal(4, [(0,1)], 3)',
        expectedJson: '[3]',
        hidden: true
      },
      {
        name: 'Hidden #2（越界起點）',
        callExpr: 'dfs_traversal(3, [(0,1)], 5)',
        expectedJson: '[]',
        hidden: true
      },
      {
        name: 'Hidden #3（無向環防無窮遞迴）',
        callExpr: 'dfs_traversal(4, [(0,1),(1,2),(2,3),(3,0)], 0)',
        expectedJson: '[0, 1, 2, 3]',
        hidden: true
      }
    ]
  }
}
