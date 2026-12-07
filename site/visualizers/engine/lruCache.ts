export interface LruOp {
  type: 'put' | 'get'
  key: string
  value?: number
}

export interface LruCacheStep {
  capacity: number
  /** 由左到右排列：index 0 是 MRU（最新使用），尾端是 LRU（最久未用） */
  order: Array<{ key: string; value: number }>
  activeKey: string | null
  evictedKey: string | null
  opLabel: string
  codeLine: number
  description: string
}

export const LRU_CACHE_PSEUDOCODE = [
  'map = {}  # key -> DLL Node; head(MRU) <-> ... <-> tail(LRU)',
  'def get(key):',
  '    if key not in map: return -1',
  '    move_to_front(map[key]); return map[key].val',
  'def put(key, val):',
  '    insert_or_update_at_front(key, val)',
  '    if len(map) > capacity: evict_tail_lru()'
]

export function generateLruCacheSteps(
  capacity: number,
  ops: LruOp[]
): LruCacheStep[] {
  const order: Array<{ key: string; value: number }> = []
  const steps: LruCacheStep[] = []

  const snap = (
    activeKey: string | null,
    evictedKey: string | null,
    opLabel: string,
    codeLine: number,
    description: string
  ) => {
    steps.push({
      capacity,
      order: order.map((x) => ({ ...x })),
      activeKey,
      evictedKey,
      opLabel,
      codeLine,
      description
    })
  }

  snap(
    null,
    null,
    'INIT',
    0,
    `建立容量 capacity = ${capacity} 的 LRU Cache：HashMap 負責 O(1) 定位，雙向鏈結串列維護最新（左）到最舊（右）順序。`
  )

  for (const op of ops) {
    if (op.type === 'get') {
      const idx = order.findIndex((x) => x.key === op.key)
      if (idx === -1) {
        snap(
          null,
          null,
          `get(${op.key}) → -1`,
          2,
          `get(${op.key})：不在 HashMap 中（Cache Miss），回傳 -1。`
        )
      } else {
        const [item] = order.splice(idx, 1)
        order.unshift(item)
        snap(
          item.key,
          null,
          `get(${op.key}) → ${item.value}`,
          3,
          `get(${op.key}) 命中（值 ${item.value}）！立刻把節點 ${op.key} 抽出來移到最左側（MRU 最新）。`
        )
      }
    } else {
      const val = op.value ?? 0
      const idx = order.findIndex((x) => x.key === op.key)
      if (idx !== -1) {
        order.splice(idx, 1)
      }
      order.unshift({ key: op.key, value: val })

      let evicted: string | null = null
      if (order.length > capacity) {
        const removed = order.pop()!
        evicted = removed.key
        snap(
          op.key,
          evicted,
          `put(${op.key}, ${val})`,
          6,
          `put(${op.key}, ${val}) 放到最左側；因超出容量 ${capacity}，淘汰最右側最久未用的 LRU 節點 ${evicted}！`
        )
      } else {
        snap(
          op.key,
          null,
          `put(${op.key}, ${val})`,
          5,
          `put(${op.key}, ${val}) 插入最左側（MRU），目前使用 ${order.length}/${capacity} 格。`
        )
      }
    }
  }

  snap(null, null, 'DONE', 0, '所有快取操作完成！每次 get 與 put 都是嚴格 O(1) 時間。')
  return steps
}
