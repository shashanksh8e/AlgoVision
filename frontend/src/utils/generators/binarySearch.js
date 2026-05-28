export function generateBinarySearchSteps(sortedArr, target) {
  const array = [...sortedArr].sort((a, b) => a - b)
  const steps = []
  let low = 0
  let high = array.length - 1

  steps.push({
    array: [...array],
    low,
    high,
    mid: null,
    target,
    found: false,
    message: `Search for ${target} in sorted array`,
  })

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    steps.push({
      array: [...array],
      low,
      high,
      mid,
      target,
      found: false,
      message: `mid = ${mid}, arr[${mid}] = ${array[mid]}`,
    })

    if (array[mid] === target) {
      steps.push({
        array: [...array],
        low,
        high,
        mid,
        target,
        found: true,
        message: `Found ${target} at index ${mid}!`,
      })
      return steps
    }

    if (array[mid] < target) {
      steps.push({
        array: [...array],
        low: mid + 1,
        high,
        mid,
        target,
        found: false,
        eliminated: Array.from({ length: mid - low + 1 }, (_, i) => low + i),
        message: `${array[mid]} < ${target} → search right half`,
      })
      low = mid + 1
    } else {
      steps.push({
        array: [...array],
        low,
        high: mid - 1,
        mid,
        target,
        found: false,
        eliminated: Array.from({ length: high - mid + 1 }, (_, i) => mid + i),
        message: `${array[mid]} > ${target} → search left half`,
      })
      high = mid - 1
    }
  }

  steps.push({
    array: [...array],
    low,
    high,
    mid: null,
    target,
    found: false,
    notFound: true,
    message: `${target} not found in array`,
  })
  return steps
}
