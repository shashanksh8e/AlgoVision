export function generateBubbleSortSteps(arr) {
  const array = [...arr]
  const n = array.length
  const steps = [{ array: [...array], comparing: [], swapping: [], sorted: [], message: 'Starting Bubble Sort' }]

  for (let i = 0; i < n - 1; i++) {
    let swapped = false
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        message: `Compare ${array[j]} and ${array[j + 1]}`,
      })
      if (array[j] > array[j + 1]) {
        ;[array[j], array[j + 1]] = [array[j + 1], array[j]]
        swapped = true
        steps.push({
          array: [...array],
          comparing: [j, j + 1],
          swapping: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          message: `Swap → [${array.join(', ')}]`,
        })
      }
    }
    steps.push({
      array: [...array],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
      message: `End of pass ${i + 1}`,
    })
    if (!swapped) break
  }

  steps.push({
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: array.map((_, idx) => idx),
    message: 'Array is sorted!',
  })
  return steps
}

export function parseArrayInput(input, defaultArr = [64, 34, 25, 12, 22, 11, 90]) {
  const parsed = input
    .split(/[,\s]+/)
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => !Number.isNaN(n))
  if (parsed.length < 2 || parsed.length > 20) return defaultArr
  return parsed
}
