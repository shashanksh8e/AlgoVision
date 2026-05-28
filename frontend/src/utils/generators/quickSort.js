import { parseArrayInput } from './bubbleSort'

export { parseArrayInput }

export function generateQuickSortSteps(arr) {
  const array = [...arr]
  const steps = [{ array: [...array], comparing: [], pivot: null, partition: [], sorted: [], message: 'Starting Quick Sort' }]

  function partition(low, high) {
    const pivotVal = array[high]
    steps.push({
      array: [...array],
      comparing: [],
      pivot: high,
      partition: [],
      sorted: [],
      message: `Choose pivot = ${pivotVal} at index ${high}`,
    })
    let i = low - 1
    for (let j = low; j < high; j++) {
      steps.push({
        array: [...array],
        comparing: [j, high],
        pivot: high,
        partition: Array.from({ length: i - low + 1 }, (_, k) => low + k).filter((x) => x >= low),
        sorted: [],
        message: `Compare arr[${j}]=${array[j]} with pivot ${pivotVal}`,
      })
      if (array[j] < pivotVal) {
        i++
        if (i !== j) {
          ;[array[i], array[j]] = [array[j], array[i]]
          steps.push({
            array: [...array],
            comparing: [i, j],
            swapping: [i, j],
            pivot: high,
            partition: [],
            sorted: [],
            message: `Swap smaller element into partition`,
          })
        }
      }
    }
    ;[array[i + 1], array[high]] = [array[high], array[i + 1]]
    const p = i + 1
    steps.push({
      array: [...array],
      comparing: [],
      pivot: p,
      partition: [],
      sorted: [p],
      message: `Place pivot at index ${p}`,
    })
    return p
  }

  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high)
      quickSort(low, pi - 1)
      quickSort(pi + 1, high)
    }
  }

  quickSort(0, array.length - 1)
  steps.push({
    array: [...array],
    comparing: [],
    pivot: null,
    partition: [],
    sorted: array.map((_, i) => i),
    message: 'Array is sorted!',
  })
  return steps
}
