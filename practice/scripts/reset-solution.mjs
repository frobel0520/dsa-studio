import { copyFileSync, existsSync } from 'node:fs'
import path from 'node:path'

const topic = process.argv[2]

if (!topic) {
  console.error('Usage: npm run practice:reset -- <category>/<topic>')
  console.error('Example: npm run practice:reset -- sorting/quick-sort')
  process.exit(1)
}

const topicDir = path.resolve(process.cwd(), 'practice', topic)
const pairs = [
  ['python/skeleton.py', 'python/solution.py'],
  ['cpp/skeleton.hpp', 'cpp/solution.hpp']
]

let copied = 0
for (const [srcRel, dstRel] of pairs) {
  const src = path.join(topicDir, srcRel)
  const dst = path.join(topicDir, dstRel)
  if (existsSync(src)) {
    copyFileSync(src, dst)
    console.log(`Reset ${path.relative(process.cwd(), dst)} from ${srcRel}`)
    copied += 1
  }
}

if (copied === 0) {
  console.error(`No skeleton files found under practice/${topic}`)
  process.exit(1)
}
