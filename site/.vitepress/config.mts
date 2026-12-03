import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'DSA Studio',
  description: '演算法互動動畫、觀念筆記與 Optional 網頁練習室',
  lang: 'zh-Hant',
  base: '/dsa-studio/',
  cleanUrls: true,
  appearance: true,
  head: [
    [
      'meta',
      {
        'http-equiv': 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https://cdn.jsdelivr.net; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'"
      }
    ]
  ],
  themeConfig: {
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
        text: '陣列、指標與堆疊',
        items: [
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
          { text: 'Reverse Linked List 原地反轉', link: '/topics/linked-list/reverse' }
        ]
      },
      {
        text: '圖論（Graph）',
        items: [
          { text: 'Graph 建圖與資料結構', link: '/topics/graph/graph-representation' },
          { text: 'DFS 深度優先搜尋', link: '/topics/graph/dfs' },
          { text: 'BFS 廣度優先搜尋', link: '/topics/graph/bfs' }
        ]
      },
      {
        text: '動態規劃（DP）',
        items: [
          { text: '2D DP — LCS 最長共同子序列', link: '/topics/dp/lcs' }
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
