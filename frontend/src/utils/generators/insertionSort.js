import { parseArrayInput } from './bubbleSort'

export { parseArrayInput }

export function generateInsertionSortSteps(arr) {
  const array = [...arr]
  const n = array.length
  const steps = [{ array: [...array], comparing: [], keyIdx: null, shifting: [], sorted: [0], message: 'Starting Insertion Sort (index 0 is trivially sorted)' }]

  for (let i = 1; i < n; i++) {
    const key = array[i]
    let j = i - 1
    steps.push({
      array: [...array],
      comparing: [i],
      keyIdx: i,
      shifting: [],
      sorted: Array.from({ length: i }, (_, k) => k),
      message: `Insert key ${key} into sorted portion [0..${i - 1}]`,
    })
    while (j >= 0 && array[j] > key) {
      steps.push({
        array: [...array],
        comparing: [j, j + 1],
        keyIdx: i,
        shifting: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Shift ${array[j]} right (>${key})`,
      })
      array[j + 1] = array[j]
      j--
    }
    array[j + 1] = key
    steps.push({
      array: [...array],
      comparing: [j + 1],
      keyIdx: j + 1,
      shifting: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      message: `Place key ${key} at index ${j + 1}`,
    })
  }

  steps.push({
    array: [...array],
    comparing: [],
    sorted: array.map((_, idx) => idx),
    message: 'Array is sorted!',
  })
  return steps
}
