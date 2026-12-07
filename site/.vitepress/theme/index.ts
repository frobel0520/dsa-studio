import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BacktrackingVisualizer from '../../visualizers/components/BacktrackingVisualizer.vue'
import BinaryHeapVisualizer from '../../visualizers/components/BinaryHeapVisualizer.vue'
import BinarySearchVisualizer from '../../visualizers/components/BinarySearchVisualizer.vue'
import BinaryTreeVisualizer from '../../visualizers/components/BinaryTreeVisualizer.vue'
import BitXorVisualizer from '../../visualizers/components/BitXorVisualizer.vue'
import CodePracticePlayground from '../../visualizers/components/CodePracticePlayground.vue'
import CoinChangeVisualizer from '../../visualizers/components/CoinChangeVisualizer.vue'
import DijkstraVisualizer from '../../visualizers/components/DijkstraVisualizer.vue'
import DpLcsVisualizer from '../../visualizers/components/DpLcsVisualizer.vue'
import FloydCycleVisualizer from '../../visualizers/components/FloydCycleVisualizer.vue'
import GraphBfsVisualizer from '../../visualizers/components/GraphBfsVisualizer.vue'
import GraphBuilderVisualizer from '../../visualizers/components/GraphBuilderVisualizer.vue'
import GraphDfsVisualizer from '../../visualizers/components/GraphDfsVisualizer.vue'
import HashMapVisualizer from '../../visualizers/components/HashMapVisualizer.vue'
import KadaneVisualizer from '../../visualizers/components/KadaneVisualizer.vue'
import LinkedListVisualizer from '../../visualizers/components/LinkedListVisualizer.vue'
import LruCacheVisualizer from '../../visualizers/components/LruCacheVisualizer.vue'
import MergeIntervalsVisualizer from '../../visualizers/components/MergeIntervalsVisualizer.vue'
import MonotonicStackVisualizer from '../../visualizers/components/MonotonicStackVisualizer.vue'
import PrefixProductVisualizer from '../../visualizers/components/PrefixProductVisualizer.vue'
import QuickSortVisualizer from '../../visualizers/components/QuickSortVisualizer.vue'
import SlidingWindowVisualizer from '../../visualizers/components/SlidingWindowVisualizer.vue'
import TopoSortVisualizer from '../../visualizers/components/TopoSortVisualizer.vue'
import TrieVisualizer from '../../visualizers/components/TrieVisualizer.vue'
import TwoPointersVisualizer from '../../visualizers/components/TwoPointersVisualizer.vue'
import UnionFindVisualizer from '../../visualizers/components/UnionFindVisualizer.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('QuickSortVisualizer', QuickSortVisualizer)
    app.component('HashMapVisualizer', HashMapVisualizer)
    app.component('PrefixProductVisualizer', PrefixProductVisualizer)
    app.component('TwoPointersVisualizer', TwoPointersVisualizer)
    app.component('SlidingWindowVisualizer', SlidingWindowVisualizer)
    app.component('BinarySearchVisualizer', BinarySearchVisualizer)
    app.component('MonotonicStackVisualizer', MonotonicStackVisualizer)
    app.component('LinkedListVisualizer', LinkedListVisualizer)
    app.component('FloydCycleVisualizer', FloydCycleVisualizer)
    app.component('LruCacheVisualizer', LruCacheVisualizer)
    app.component('BinaryTreeVisualizer', BinaryTreeVisualizer)
    app.component('TrieVisualizer', TrieVisualizer)
    app.component('BinaryHeapVisualizer', BinaryHeapVisualizer)
    app.component('BacktrackingVisualizer', BacktrackingVisualizer)
    app.component('GraphBuilderVisualizer', GraphBuilderVisualizer)
    app.component('GraphDfsVisualizer', GraphDfsVisualizer)
    app.component('GraphBfsVisualizer', GraphBfsVisualizer)
    app.component('TopoSortVisualizer', TopoSortVisualizer)
    app.component('UnionFindVisualizer', UnionFindVisualizer)
    app.component('DijkstraVisualizer', DijkstraVisualizer)
    app.component('CoinChangeVisualizer', CoinChangeVisualizer)
    app.component('DpLcsVisualizer', DpLcsVisualizer)
    app.component('MergeIntervalsVisualizer', MergeIntervalsVisualizer)
    app.component('KadaneVisualizer', KadaneVisualizer)
    app.component('BitXorVisualizer', BitXorVisualizer)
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
