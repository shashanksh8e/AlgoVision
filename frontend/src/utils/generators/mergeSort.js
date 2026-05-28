export function generateMergeSortSteps(arr) {
  const steps = []
  const aux = new Array(arr.length)

  function mergeSort(array, left, right) {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    steps.push({
      array: [...array],
      left,
      mid,
      right,
      highlight: [left, right],
      phase: 'split',
      message: `Split [${left}..${right}] at mid ${mid}`,
    })
    mergeSort(array, left, mid)
    mergeSort(array, mid + 1, right)
    merge(array, left, mid, right)
  }

  function merge(array, left, mid, right) {
    let i = left
    let j = mid + 1
    let k = left
    const merging = []

    while (i <= mid && j <= right) {
      steps.push({
        array: [...array],
        left,
        mid,
        right,
        highlight: [i, j],
        merging: [...merging],
        phase: 'compare',
        message: `Compare ${array[i]} vs ${array[j]}`,
      })
      if (array[i] <= array[j]) {
        aux[k++] = array[i++]
        merging.push(i - 1)
      } else {
        aux[k++] = array[j++]
        merging.push(j - 1)
      }
    }
    while (i <= mid) aux[k++] = array[i++]
    while (j <= right) aux[k++] = array[j++]
    for (let t = left; t <= right; t++) array[t] = aux[t]
    steps.push({
      array: [...array],
      left,
      mid,
      right,
      highlight: Array.from({ length: right - left + 1 }, (_, x) => left + x),
      phase: 'merged',
      message: `Merged segment [${left}..${right}]`,
    })
  }

  const array = [...arr]
  steps.push({ array: [...array], phase: 'start', message: 'Starting Merge Sort' })
  mergeSort(array, 0, array.length - 1)
  steps.push({ array: [...array], phase: 'done', sorted: true, message: 'Sort complete!' })
  return steps
}
