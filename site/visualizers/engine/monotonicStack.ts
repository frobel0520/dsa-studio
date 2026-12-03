export interface MonotonicStackStep {
  temps: number[]
  currentDay: number | null
  stack: number[]
  poppedDay: number | null
  answers: number[]
  codeLine: number
  description: string
}

export const MONOTONIC_STACK_PSEUDOCODE = [
  'ans = [0] * len(temps); stack = []  # 存尚未等到升溫的索引',
  'for day, t in enumerate(temps):',
  '    while stack and temps[stack[-1]] < t:',
  '        prev = stack.pop()',
  '        ans[prev] = day - prev',
  '    stack.append(day)'
]

export function generateMonotonicStackSteps(
  temps: number[]
): MonotonicStackStep[] {
  const answers = Array.from({ length: temps.length }, () => 0)
  const stack: number[] = []
  const steps: MonotonicStackStep[] = []

  steps.push({
    temps,
    currentDay: null,
    stack: [],
    poppedDay: null,
    answers: [...answers],
    codeLine: 0,
    description: '初始化空堆疊（維持溫度由底到頂嚴格遞減）與全 0 的答案陣列。'
  })

  for (let day = 0; day < temps.length; day += 1) {
    const t = temps[day]
    steps.push({
      temps,
      currentDay: day,
      stack: [...stack],
      poppedDay: null,
      answers: [...answers],
      codeLine: 1,
      description: `掃描第 ${day} 天（溫度 ${t}°），準備與堆疊頂端比較。`
    })

    while (stack.length > 0 && temps[stack[stack.length - 1]] < t) {
      const prev = stack.pop()!
      answers[prev] = day - prev
      steps.push({
        temps,
        currentDay: day,
        stack: [...stack],
        poppedDay: prev,
        answers: [...answers],
        codeLine: 4,
        description: `${t}° > 堆疊頂端第 ${prev} 天（${temps[prev]}°）！彈出 day ${prev}，填入等待天數 ans[${prev}] = ${day} - ${prev} = ${day - prev}。`
      })
    }

    stack.push(day)
    steps.push({
      temps,
      currentDay: day,
      stack: [...stack],
      poppedDay: null,
      answers: [...answers],
      codeLine: 5,
      description: `將第 ${day} 天（${t}°）推入單調遞減堆疊，等待未來更溫暖的一天。`
    })
  }

  steps.push({
    temps,
    currentDay: null,
    stack: [...stack],
    poppedDay: null,
    answers: [...answers],
    codeLine: 0,
    description: `掃描完成！留在堆疊中的索引之後都沒等到更暖的日子，保持 0。結果：[${answers.join(', ')}]。`
  })

  return steps
}
