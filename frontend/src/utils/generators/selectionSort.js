import { parseArrayInput } from './bubbleSort'

export { parseArrayInput }

export function generateSelectionSortSteps(arr) {
  const array = [...arr]
  const n = array.length
  const steps = [{ array: [...array], comparing: [], minIdx: null, current: null, sorted: [], message: 'Starting Selection Sort' }]

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    steps.push({
      array: [...array],
      comparing: [i],
      minIdx,
      current: i,
      sorted: Array.from({ length: i }, (_, k) => k),
      message: `Pass ${i + 1}: find minimum in unsorted region`,
    })
    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...array],
        comparing: [minIdx, j],
        minIdx,
        current: j,
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Compare arr[${minIdx}]=${array[minIdx]} with arr[${j}]=${array[j]}`,
      })
      if (array[j] < array[minIdx]) {
        minIdx = j
        steps.push({
          array: [...array],
          comparing: [minIdx],
          minIdx,
          current: j,
          sorted: Array.from({ length: i }, (_, k) => k),
          message: `New minimum at index ${minIdx}`,
        })
      }
    }
    if (minIdx !== i) {
      ;[array[i], array[minIdx]] = [array[minIdx], array[i]]
      steps.push({
        array: [...array],
        comparing: [],
        swapping: [i, minIdx],
        minIdx,
        current: i,
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Swap minimum into position ${i}`,
      })
    }
    steps.push({
      array: [...array],
      comparing: [],
      minIdx: null,
      current: null,
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      message: `Position ${i} is fixed`,
    })
  }

  steps.push({
    array: [...array],
    comparing: [],
    sorted: array.map((_, i) => i),
    message: 'Array is sorted!',
  })
  return steps
}
