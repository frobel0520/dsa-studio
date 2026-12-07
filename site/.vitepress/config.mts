import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'DSA Studio',
  description: '演算法互動動畫、觀念筆記與 Optional 網頁練習室',
  lang: 'zh-Hant',
  base: '/',
  cleanUrls: true,
  appearance: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#faf7f2', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#1c1917', media: '(prefers-color-scheme: dark)' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'DSA Studio' }]
  ],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: '首頁', link: '/' },
      { text: '學習路線', link: '/roadmap' },
      { text: '主題筆記', link: '/topics/sorting/quick-sort' },
      { text: '刷題進度', link: '/tracker' }
    ],
    sidebar: [
      {
        text: '導覽與進度',
        items: [
          { text: 'Phase 1 學習路線圖', link: '/roadmap' },
          { text: '經典題型複習表', link: '/tracker' }
        ]
      },
      {
        text: '陣列、雜湊、指標與堆疊',
        items: [
          { text: 'Hash Map 雜湊與 Two Sum', link: '/topics/arrays/hash-map' },
          { text: 'Prefix & Suffix 前後綴乘積', link: '/topics/arrays/prefix-product' },
          { text: 'Quick Sort 快速排序', link: '/topics/sorting/quick-sort' },
          { text: 'Two Pointers 相向雙指標', link: '/topics/arrays/two-pointers' },
          { text: 'Sliding Window 滑動視窗', link: '/topics/arrays/sliding-window' },
          { text: 'Binary Search 二分搜尋', link: '/topics/arrays/binary-search' },
          { text: 'Monotonic Stack 單調堆疊', link: '/topics/arrays/monotonic-stack' }
        ]
      },
      {
        text: '鏈結串列（Linked List）',
        items: [
          { text: 'Reverse Linked List 原地反轉', link: '/topics/linked-list/reverse' },
          { text: 'Floyd 快慢指標判環', link: '/topics/linked-list/cycle' },
          { text: 'LRU Cache（DLL + HashMap）', link: '/topics/linked-list/lru-cache' }
        ]
      },
      {
        text: '樹、前綴樹與堆積',
        items: [
          { text: 'Binary Tree DFS 前中後序', link: '/topics/trees/binary-tree-dfs' },
          { text: 'Trie 前綴樹建樹與查詢', link: '/topics/tries/trie' },
          { text: 'Binary Heap 堆積與 Top-K', link: '/topics/heap/binary-heap' }
        ]
      },
      {
        text: '回溯法（Backtracking）',
        items: [
          { text: 'Subsets 決策樹展開與回溯', link: '/topics/backtracking/subsets' }
        ]
      },
      {
        text: '圖論（Graph）',
        items: [
          { text: 'Graph 建圖與資料結構', link: '/topics/graph/graph-representation' },
          { text: 'DFS 深度優先搜尋', link: '/topics/graph/dfs' },
          { text: 'BFS 廣度優先搜尋', link: '/topics/graph/bfs' },
          { text: 'Topological Sort 拓撲排序', link: '/topics/graph/topological-sort' },
          { text: 'Union-Find 並查集', link: '/topics/graph/union-find' },
          { text: 'Dijkstra 最短路徑', link: '/topics/graph/dijkstra' }
        ]
      },
      {
        text: 'DP、貪心、區間與位元',
        items: [
          { text: '1-D DP — Coin Change', link: '/topics/dp/coin-change' },
          { text: '2-D DP — LCS 最長共同子序列', link: '/topics/dp/lcs' },
          { text: 'Merge Intervals 區間合併', link: '/topics/intervals/merge-intervals' },
          { text: 'Greedy — Kadane 最大子陣列', link: '/topics/greedy/kadane' },
          { text: 'Bit Manipulation — XOR 消去', link: '/topics/math-bit/bit-xor' }
        ]
      }
    ],
    search: {
      provider: 'local'
    },
    outline: {
      label: '本頁目錄',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    darkModeSwitchLabel: '切換深淺主題',
    sidebarMenuLabel: '目錄',
    returnToTopLabel: '回到頂部',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/frobel0520/dsa-studio' }
    ]
  }
})
