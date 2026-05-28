import { parseArrayInput } from './bubbleSort'

export { parseArrayInput }

export function generateLinearSearchSteps(arr, target) {
  const array = [...arr]
  const steps = [
    {
      array: [...array],
      current: null,
      target,
      found: false,
      scanned: [],
      message: `Linear search for ${target}`,
    },
  ]

  for (let i = 0; i < array.length; i++) {
    steps.push({
      array: [...array],
      current: i,
      target,
      found: false,
      scanned: Array.from({ length: i }, (_, k) => k),
      message: `Check index ${i}: arr[${i}] = ${array[i]}`,
    })
    if (array[i] === target) {
      steps.push({
        array: [...array],
        current: i,
        target,
        found: true,
        scanned: Array.from({ length: i + 1 }, (_, k) => k),
        message: `Found ${target} at index ${i}!`,
      })
      return steps
    }
  }

  steps.push({
    array: [...array],
    current: null,
    target,
    found: false,
    notFound: true,
    scanned: array.map((_, i) => i),
    message: `${target} not found after scanning entire array`,
  })
  return steps
}
