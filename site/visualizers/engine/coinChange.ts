export interface CoinChangeStep {
  coins: number[]
  amount: number
  dp: number[]
  activeAmount: number | null
  fromAmount: number | null
  activeCoin: number | null
  codeLine: number
  description: string
}

export const COIN_CHANGE_PSEUDOCODE = [
  'dp = [inf] * (amount + 1); dp[0] = 0',
  'for a in range(1, amount + 1):',
  '    for c in coins:',
  '        if a - c >= 0:',
  '            dp[a] = min(dp[a], dp[a - c] + 1)',
  'return dp[amount] if dp[amount] != inf else -1'
]

export function generateCoinChangeSteps(
  coins: number[],
  amount: number
): CoinChangeStep[] {
  const INF = amount + 1
  const dp = Array.from({ length: amount + 1 }, () => INF)
  dp[0] = 0
  const steps: CoinChangeStep[] = []

  const snap = (
    activeAmount: number | null,
    fromAmount: number | null,
    activeCoin: number | null,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      coins,
      amount,
      dp: dp.map((v) => (v > amount ? -1 : v)),
      activeAmount,
      fromAmount,
      activeCoin,
      codeLine,
      description
    })
  }

  snap(
    0,
    null,
    null,
    0,
    `初始化 dp[0] = 0（湊出 0 元需 0 枚硬幣），其餘金額設為 ∞；可用硬幣 [${coins.join(', ')}]。`
  )

  for (let a = 1; a <= amount; a += 1) {
    for (const c of coins) {
      if (a - c < 0) continue
      const candidate = dp[a - c] + 1
      const improved = candidate < dp[a]
      if (improved) {
        dp[a] = candidate
      }
      snap(
        a,
        a - c,
        c,
        4,
        `湊 ${a} 元嘗試硬幣 ${c}：回看 dp[${a - c}] (${dp[a - c] > amount ? '∞' : dp[a - c]}) + 1 → ${improved ? `更新 dp[${a}] = ${dp[a]}！` : `未優於目前 dp[${a}] = ${dp[a] > amount ? '∞' : dp[a]}。`}`
      )
    }
  }

  snap(
    amount,
    null,
    null,
    5,
    dp[amount] > amount
      ? `無法湊出 ${amount} 元，回傳 -1。`
      : `填表完成！湊出 ${amount} 元最少需要 dp[${amount}] = ${dp[amount]} 枚硬幣。`
  )

  return steps
}
