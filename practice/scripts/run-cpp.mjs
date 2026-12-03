import { spawnSync } from 'node:child_process'
import { mkdirSync, readdirSync, statSync } from 'node:fs'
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
const buildDir = path.join(practiceRoot, '.build')
mkdirSync(buildDir, { recursive: true })

function findCppTests(dir) {
  const results = []
  for (const entry of readdirSync(dir)) {
    if (
      dir === practiceRoot &&
      (entry === 'scripts' || entry === 'cpp' || entry === '.build')
    ) {
      continue
    }
    const full = path.join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      results.push(...findCppTests(full))
    } else if (entry === 'test_solution.cpp') {
      results.push(full)
    }
  }
  return results
}

const allTests = findCppTests(practiceRoot).filter((filePath) => {
  if (!filter) return true
  return filePath.includes(filter)
})

if (allTests.length === 0) {
  console.error(`No C++ practice tests matched${filter ? ` filter "${filter}"` : ''}.`)
  process.exit(1)
}

const defineFlag = mode === 'reference' ? '-DDSA_USE_REFERENCE' : '-DDSA_USE_SOLUTION'
let failed = 0

for (const testFile of allTests) {
  const rel = path.relative(process.cwd(), testFile)
  const binName = rel.replace(/[^a-zA-Z0-9_-]/g, '_')
  const outBin = path.join(buildDir, binName)

  console.log(`\n[C++:${mode}] Building & running ${rel}`)
  const compile = spawnSync(
    'g++',
    [
      '-std=c++20',
      '-Wall',
      '-Wextra',
      '-Werror',
      defineFlag,
      `-I${path.join(practiceRoot, 'cpp')}`,
      testFile,
      '-o',
      outBin
    ],
    { stdio: 'inherit' }
  )

  if (compile.status !== 0) {
    failed += 1
    continue
  }

  const run = spawnSync(outBin, [], { stdio: 'inherit' })
  if (run.status !== 0) {
    failed += 1
  }
}

if (failed > 0) {
  process.exit(1)
}
