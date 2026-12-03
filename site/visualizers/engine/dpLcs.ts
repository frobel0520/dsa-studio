export interface DpLcsStep {
  text1: string
  text2: string
  dp: number[][]
  activeCell: [number, number] | null
  sourceCells: Array<[number, number]>
  matched: boolean
  codeLine: number
  description: string
}

export const DP_LCS_PSEUDOCODE = [
  'dp = [[0] * (n + 1) for _ in range(m + 1)]',
  'for i in range(1, m + 1):',
  '    for j in range(1, n + 1):',
  '        if text1[i - 1] == text2[j - 1]:',
  '            dp[i][j] = dp[i - 1][j - 1] + 1  # 字元相同，斜對角 + 1',
  '        else:',
  '            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # 取上或左較大值',
  'return dp[m][n]'
]

export function generateDpLcsSteps(text1: string, text2: string): DpLcsStep[] {
  const m = text1.length
  const n = text2.length
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array.from({ length: n + 1 }, () => 0)
  )
  const steps: DpLcsStep[] = []

  const cloneDp = (): number[][] => dp.map((row) => [...row])

  steps.push({
    text1,
    text2,
    dp: cloneDp(),
    activeCell: null,
    sourceCells: [],
    matched: false,
    codeLine: 0,
    description: `建立 (${m + 1})×(${n + 1}) 的 DP 表格，第 0 列與第 0 欄皆為 0（代表空字串的 LCS 長度為 0）。`
  })

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const c1 = text1[i - 1]
      const c2 = text2[j - 1]
      if (c1 === c2) {
        dp[i][j] = dp[i - 1][j - 1] + 1
        steps.push({
          text1,
          text2,
          dp: cloneDp(),
          activeCell: [i, j],
          sourceCells: [[i - 1, j - 1]],
          matched: true,
          codeLine: 4,
          description: `比對 '${c1}' == '${c2}' 命中！dp[${i}][${j}] = 左上 dp[${i - 1}][${j - 1}](${dp[i - 1][j - 1]}) + 1 = ${dp[i][j]}。`
        })
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
        steps.push({
          text1,
          text2,
          dp: cloneDp(),
          activeCell: [i, j],
          sourceCells: [
            [i - 1, j],
            [i, j - 1]
          ],
          matched: false,
          codeLine: 6,
          description: `比對 '${c1}' != '${c2}'：dp[${i}][${j}] = max(上方 ${dp[i - 1][j]}, 左方 ${dp[i][j - 1]}) = ${dp[i][j]}。`
        })
      }
    }
  }

  steps.push({
    text1,
    text2,
    dp: cloneDp(),
    activeCell: [m, n],
    sourceCells: [],
    matched: true,
    codeLine: 7,
    description: `填表完成！"${text1}" 與 "${text2}" 的最長共同子序列（LCS）長度為 dp[${m}][${n}] = ${dp[m][n]}。`
  })

  return steps
}
