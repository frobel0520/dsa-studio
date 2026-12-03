import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CodePracticePlayground from '../../visualizers/components/CodePracticePlayground.vue'
import GraphBuilderVisualizer from '../../visualizers/components/GraphBuilderVisualizer.vue'
import GraphDfsVisualizer from '../../visualizers/components/GraphDfsVisualizer.vue'
import QuickSortVisualizer from '../../visualizers/components/QuickSortVisualizer.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('QuickSortVisualizer', QuickSortVisualizer)
    app.component('GraphBuilderVisualizer', GraphBuilderVisualizer)
    app.component('GraphDfsVisualizer', GraphDfsVisualizer)
    app.component('CodePracticePlayground', CodePracticePlayground)
  }
} satisfies Theme
