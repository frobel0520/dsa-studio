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

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/'
const PYODIDE_SCRIPT_SHA384_B64 =
  'tSKqtqt5i9t+BKiXGOGifQBi2UQGv0DKKTl7grFv4cS4c8bc/Zc+PI+1O2Bj+xtC'
const EXECUTION_TIMEOUT_MS = 5000

const WORKER_SOURCE = `
const INDEX_URL = ${JSON.stringify(PYODIDE_INDEX_URL)};
const EXPECTED_SHA384 = ${JSON.stringify(PYODIDE_SCRIPT_SHA384_B64)};
let pyodideReady = null;

async function sha384Base64(buffer) {
  const digest = await crypto.subtle.digest('SHA-384', buffer);
  const bytes = new Uint8Array(digest);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

async function ensurePyodide() {
  if (!pyodideReady) {
    pyodideReady = (async () => {
      const resp = await fetch(INDEX_URL + 'pyodide.js', { mode: 'cors' });
      if (!resp.ok) {
        throw new Error('無法載入 Pyodide 執行環境（HTTP ' + resp.status + '）');
      }
      const buf = await resp.arrayBuffer();
      const actualHash = await sha384Base64(buf);
      if (actualHash !== EXPECTED_SHA384) {
        throw new Error('Pyodide 腳本完整性驗證失敗（SHA-384 不符）');
      }
      const blobUrl = URL.createObjectURL(new Blob([buf], { type: 'text/javascript' }));
      try {
        importScripts(blobUrl);
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
      if (typeof self.loadPyodide !== 'function') {
        throw new Error('Pyodide 載入完成但找不到 loadPyodide 入口');
      }
      return self.loadPyodide({ indexURL: INDEX_URL });
    })();
  }
  return pyodideReady;
}

self.onmessage = async (event) => {
  const { id, payload } = event.data;
  try {
    const pyodide = await ensurePyodide();
    self.postMessage({ id, type: 'ready' });
    const runnerScript = \`
import json, time, traceback

payload = json.loads(\${JSON.stringify(JSON.stringify(payload))})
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
\`;
    const raw = await pyodide.runPythonAsync(runnerScript);
    self.postMessage({ id, type: 'result', results: JSON.parse(String(raw)) });
  } catch (err) {
    self.postMessage({
      id,
      type: 'error',
      error: err instanceof Error ? err.message : String(err)
    });
  }
};
`

let workerInstance: Worker | null = null
let workerUrl: string | null = null
let nextRequestId = 1

function getWorker(): Worker {
  if (!workerInstance) {
    workerUrl = URL.createObjectURL(
      new Blob([WORKER_SOURCE], { type: 'text/javascript' })
    )
    workerInstance = new Worker(workerUrl)
  }
  return workerInstance
}

function resetWorker(): void {
  if (workerInstance) {
    workerInstance.terminate()
    workerInstance = null
  }
  if (workerUrl) {
    URL.revokeObjectURL(workerUrl)
    workerUrl = null
  }
}

export async function runPythonCases(
  userCode: string,
  cases: PythonCaseSpec[]
): Promise<CaseRunResult[]> {
  const worker = getWorker()
  const requestId = nextRequestId++

  const payload = {
    userCode,
    cases: cases.map((c) => ({
      name: c.name,
      callExpr: c.callExpr,
      expectedJson: c.expectedJson,
      hidden: Boolean(c.hidden)
    }))
  }

  return new Promise((resolve, reject) => {
    let execTimer: ReturnType<typeof setTimeout> | null = null

    const cleanup = () => {
      if (execTimer !== null) {
        clearTimeout(execTimer)
        execTimer = null
      }
      worker.removeEventListener('message', onMessage)
      worker.removeEventListener('error', onError)
    }

    const onMessage = (event: MessageEvent) => {
      const msg = event.data as {
        id: number
        type: 'ready' | 'result' | 'error'
        results?: CaseRunResult[]
        error?: string
      }
      if (msg.id !== requestId) return

      if (msg.type === 'ready') {
        // Pyodide 載入完成後才開始計算 5 秒程式執行逾時
        execTimer = setTimeout(() => {
          cleanup()
          resetWorker()
          reject(
            new Error(
              `執行逾時（超過 ${EXECUTION_TIMEOUT_MS / 1000} 秒），請檢查程式碼是否有無窮迴圈。`
            )
          )
        }, EXECUTION_TIMEOUT_MS)
        return
      }

      cleanup()
      if (msg.type === 'result' && msg.results) {
        resolve(msg.results)
      } else {
        reject(new Error(msg.error ?? '未知的執行錯誤'))
      }
    }

    const onError = (event: ErrorEvent) => {
      cleanup()
      resetWorker()
      reject(new Error(event.message || 'Python Worker 發生錯誤'))
    }

    worker.addEventListener('message', onMessage)
    worker.addEventListener('error', onError)
    worker.postMessage({ id: requestId, payload })
  })
}
