import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { PRACTICE_PROBLEMS } from '../problems'

describe('PRACTICE_PROBLEMS integrity and Python callExpr regression', () => {
  it('has valid JSON expected outputs and accurate hasLocalPractice flags', () => {
    for (const [id, spec] of Object.entries(PRACTICE_PROBLEMS)) {
      expect(spec.id).toBe(id)
      expect(spec.cases.length).toBeGreaterThanOrEqual(2)
      for (const c of spec.cases) {
        expect(() => JSON.parse(c.expectedJson)).not.toThrow()
      }
      const localDir = path.resolve(process.cwd(), 'practice', spec.topicPath)
      expect(Boolean(spec.hasLocalPractice)).toBe(existsSync(localDir))
    }
  })

  it('executes reverse-linked-list Sample #1 without hanging (regression for P1 infinite loop)', () => {
    const spec = PRACTICE_PROBLEMS['reverse-linked-list']
    const sample1 = spec.cases[0]
    const pyScript = `
import json

class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

result = eval(${JSON.stringify(sample1.callExpr)})
assert result == json.loads(${JSON.stringify(sample1.expectedJson)}), f"Got {result}"
print(json.dumps(result))
`
    const output = execFileSync('python3', ['-c', pyScript], {
      encoding: 'utf8',
      timeout: 3000
    }).trim()
    expect(output).toBe('[4, 3, 2, 1]')
  })
})
