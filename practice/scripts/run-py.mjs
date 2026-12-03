import { spawnSync } from 'node:child_process'
import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const modeArg = args.find((arg) => arg.startsWith('--mode='))
const mode = modeArg ? modeArg.split('=')[1] : 'reference'
const filter = args.find((arg) => !arg.startsWith('--'))

if (mode !== 'reference' && mode !== 'solution') {
  console.error(`Invalid mode "${mode}". Expected "reference" or "solution".`)
  process.exit(1)
}

const practiceRoot = path.resolve(process.cwd(), 'practice')

function findPyTests(dir) {
  const results = []
  for (const entry of readdirSync(dir)) {
    if (entry === 'scripts' || entry === 'cpp' || entry === '.build' || entry === '__pycache__') {
      continue
    }
    const full = path.join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      results.push(...findPyTests(full))
    } else if (entry === 'test_solution.py') {
      results.push(full)
    }
  }
  return results
}

const allTests = findPyTests(practiceRoot).filter((filePath) => {
  if (!filter) return true
  return filePath.includes(filter)
})

if (allTests.length === 0) {
  console.error(`No Python practice tests matched${filter ? ` filter "${filter}"` : ''}.`)
  process.exit(1)
}

let failed = 0
for (const testFile of allTests) {
  const rel = path.relative(process.cwd(), testFile)
  console.log(`\n[Python:${mode}] Running ${rel}`)
  const res = spawnSync('python3', ['-m', 'unittest', testFile], {
    stdio: 'inherit',
    env: { ...process.env, DSA_MODE: mode }
  })
  if (res.status !== 0) {
    failed += 1
  }
}

if (failed > 0) {
  process.exit(1)
}
