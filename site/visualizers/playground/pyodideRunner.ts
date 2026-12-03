export interface PythonCaseSpec {
  name: string
  callExpr: string
  expectedJson: string
  hidden?: boolean
  displayInput?: string
  displayExpected?: string
}

export interface CaseRunResult {
  name: string
  hidden: boolean
  passed: boolean
  actual: string
  expected: string
  error?: string
  durationMs: number
}

interface PyodideInstance {
  runPythonAsync(code: string): Promise<unknown>
}

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideInstance>
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/'
let pyodidePromise: Promise<PyodideInstance> | null = null

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve()
      return
    }
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-pyodide-loader="true"]`
    )
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('無法載入 Pyodide 腳本')), {
        once: true
      })
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.dataset.pyodideLoader = 'true'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('無法從 jsDelivr 載入 Pyodide 執行環境'))
    document.head.appendChild(script)
  })
}

export async function ensurePyodide(): Promise<PyodideInstance> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScriptOnce(`${PYODIDE_INDEX_URL}pyodide.js`)
      if (!window.loadPyodide) {
        throw new Error('Pyodide 載入完成但找不到 loadPyodide 入口')
      }
      return window.loadPyodide({ indexURL: PYODIDE_INDEX_URL })
    })()
  }
  return pyodidePromise
}

export async function runPythonCases(
  userCode: string,
  cases: PythonCaseSpec[]
): Promise<CaseRunResult[]> {
  const pyodide = await ensurePyodide()
  const payload = JSON.stringify({
    userCode,
    cases: cases.map((c) => ({
      name: c.name,
      callExpr: c.callExpr,
      expectedJson: c.expectedJson,
      hidden: Boolean(c.hidden)
    }))
  })

  const runnerScript = `
import json, time, traceback

payload = json.loads(${JSON.stringify(payload)})
ns = {}
results = []

try:
    exec(payload["userCode"], ns)
except Exception:
    err = traceback.format_exc(limit=3)
    for c in payload["cases"]:
        results.append({
            "name": c["name"],
            "hidden": c["hidden"],
            "passed": False,
            "actual": "",
            "expected": c["expectedJson"],
            "error": err,
            "durationMs": 0.0
        })
else:
    for c in payload["cases"]:
        t0 = time.perf_counter()
        try:
            actual_val = eval(c["callExpr"], ns)
            expected_val = json.loads(c["expectedJson"])
            passed = actual_val == expected_val
            dt = round((time.perf_counter() - t0) * 1000, 2)
            results.append({
                "name": c["name"],
                "hidden": c["hidden"],
                "passed": passed,
                "actual": json.dumps(actual_val),
                "expected": c["expectedJson"],
                "durationMs": dt
            })
        except Exception:
            dt = round((time.perf_counter() - t0) * 1000, 2)
            results.append({
                "name": c["name"],
                "hidden": c["hidden"],
                "passed": False,
                "actual": "",
                "expected": c["expectedJson"],
                "error": traceback.format_exc(limit=3),
                "durationMs": dt
            })

json.dumps(results)
`

  const raw = await pyodide.runPythonAsync(runnerScript)
  return JSON.parse(String(raw)) as CaseRunResult[]
}
