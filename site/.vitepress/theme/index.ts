import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BacktrackingVisualizer from '../../visualizers/components/BacktrackingVisualizer.vue'
import BinaryHeapVisualizer from '../../visualizers/components/BinaryHeapVisualizer.vue'
import BinarySearchVisualizer from '../../visualizers/components/BinarySearchVisualizer.vue'
import BinaryTreeVisualizer from '../../visualizers/components/BinaryTreeVisualizer.vue'
import CodePracticePlayground from '../../visualizers/components/CodePracticePlayground.vue'
import DijkstraVisualizer from '../../visualizers/components/DijkstraVisualizer.vue'
import DpLcsVisualizer from '../../visualizers/components/DpLcsVisualizer.vue'
import GraphBfsVisualizer from '../../visualizers/components/GraphBfsVisualizer.vue'
import GraphBuilderVisualizer from '../../visualizers/components/GraphBuilderVisualizer.vue'
import GraphDfsVisualizer from '../../visualizers/components/GraphDfsVisualizer.vue'
import LinkedListVisualizer from '../../visualizers/components/LinkedListVisualizer.vue'
import MonotonicStackVisualizer from '../../visualizers/components/MonotonicStackVisualizer.vue'
import QuickSortVisualizer from '../../visualizers/components/QuickSortVisualizer.vue'
import SlidingWindowVisualizer from '../../visualizers/components/SlidingWindowVisualizer.vue'
import TwoPointersVisualizer from '../../visualizers/components/TwoPointersVisualizer.vue'
import UnionFindVisualizer from '../../visualizers/components/UnionFindVisualizer.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('QuickSortVisualizer', QuickSortVisualizer)
    app.component('TwoPointersVisualizer', TwoPointersVisualizer)
    app.component('SlidingWindowVisualizer', SlidingWindowVisualizer)
    app.component('BinarySearchVisualizer', BinarySearchVisualizer)
    app.component('MonotonicStackVisualizer', MonotonicStackVisualizer)
    app.component('LinkedListVisualizer', LinkedListVisualizer)
    app.component('BinaryTreeVisualizer', BinaryTreeVisualizer)
    app.component('BinaryHeapVisualizer', BinaryHeapVisualizer)
    app.component('BacktrackingVisualizer', BacktrackingVisualizer)
    app.component('GraphBuilderVisualizer', GraphBuilderVisualizer)
    app.component('GraphDfsVisualizer', GraphDfsVisualizer)
    app.component('GraphBfsVisualizer', GraphBfsVisualizer)
    app.component('UnionFindVisualizer', UnionFindVisualizer)
    app.component('DijkstraVisualizer', DijkstraVisualizer)
    app.component('DpLcsVisualizer', DpLcsVisualizer)
    app.component('CodePracticePlayground', CodePracticePlayground)

    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
          // Ignore registration errors in restricted browser contexts
        })
      })
    }
  }
} satisfies Theme
