const checks = [
  { path: '/shop', ms: [98, 102, 110, 125, 99, 86, 93, 107, 101, 109, 111, 102] },
  { path: '/api/orders', ms: [68, 61, 93, 99, 76, 158, 169, 138, 72, 81, 69, 73] },
  { path: '/pay', ms: [55, 39, 61, 33, 45, 37, 43, 49, 56, 59, 52, 48] },
]

export function load() {
  const traces = checks.map(({ path, ms }) => ({
    path, latest: ms.at(-1),
    points: ms.map((duration, i) => (10 * i) + ',' + (40 - duration / 5)).join(' '),
  }))
  return { traces }
}
