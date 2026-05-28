export const ALGORITHMS = [
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    category: 'Sorting',
    difficulty: 'Beginner',
    color: 'from-violet-500 to-purple-600',
    icon: 'bars',
    description: 'Compare adjacent elements and swap them until the array is sorted.',
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    category: 'Sorting',
    difficulty: 'Intermediate',
    color: 'from-blue-500 to-cyan-500',
    icon: 'split',
    description: 'Divide the array, sort halves recursively, then merge sorted parts.',
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort',
    category: 'Sorting',
    difficulty: 'Intermediate',
    color: 'from-fuchsia-500 to-violet-600',
    icon: 'quick',
    description: 'Pick a pivot, partition smaller/larger elements, then sort recursively.',
  },
  {
    id: 'selection-sort',
    title: 'Selection Sort',
    category: 'Sorting',
    difficulty: 'Beginner',
    color: 'from-sky-500 to-indigo-500',
    icon: 'select',
    description: 'Repeatedly select the smallest element and place it at the front.',
  },
  {
    id: 'insertion-sort',
    title: 'Insertion Sort',
    category: 'Sorting',
    difficulty: 'Beginner',
    color: 'from-lime-500 to-green-600',
    icon: 'insert',
    description: 'Build a sorted prefix by inserting each element into its correct position.',
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    category: 'Searching',
    difficulty: 'Beginner',
    color: 'from-emerald-500 to-teal-500',
    icon: 'search',
    description: 'Find a target in a sorted array by halving the search space each step.',
  },
  {
    id: 'linear-search',
    title: 'Linear Search',
    category: 'Searching',
    difficulty: 'Beginner',
    color: 'from-teal-500 to-emerald-600',
    icon: 'search',
    description: 'Scan each element one by one until the target is found or the list ends.',
  },
  {
    id: 'bfs',
    title: 'BFS Traversal',
    category: 'Graphs',
    difficulty: 'Intermediate',
    color: 'from-amber-500 to-orange-500',
    icon: 'network',
    description: 'Explore a graph level by level using a queue.',
  },
  {
    id: 'dfs',
    title: 'DFS Traversal',
    category: 'Graphs',
    difficulty: 'Intermediate',
    color: 'from-orange-500 to-red-500',
    icon: 'network',
    description: 'Explore as deep as possible along each branch before backtracking.',
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Algorithm",
    category: 'Graphs',
    difficulty: 'Advanced',
    color: 'from-rose-500 to-pink-500',
    icon: 'route',
    description: 'Find shortest paths from a source node in weighted graphs.',
  },
]

export const ALGORITHM_CONTENT = {
  'bubble-sort': {
    what: 'Bubble Sort repeatedly steps through the list, compares adjacent pairs, and swaps them if they are in the wrong order. Larger values "bubble" toward the end of the array.',
    why: 'It is one of the simplest sorting algorithms to understand and implement. While not efficient for large data, it builds intuition for comparisons, swaps, and invariant thinking.',
    applications: [
      'Teaching sorting fundamentals in CS courses',
      'Tiny datasets where simplicity matters more than speed',
      'Detecting if data is already nearly sorted (optimized variants)',
    ],
    steps: [
      'Start at the first index of the unsorted portion.',
      'Compare the current element with the next one.',
      'If the left element is greater, swap them.',
      'Move to the next pair and repeat until the end of the pass.',
      'After each pass, the largest unsorted element is in its correct position.',
      'Repeat for n−1 passes (or stop early if no swaps occur).',
    ],
    dryRun: {
      input: '[5, 3, 8, 1]',
      trace: [
        'Pass 1: compare 5&3 → swap → [3,5,8,1]; 5&8 ok; 8&1 → swap → [3,5,1,8]',
        'Pass 2: 3&5 ok; 5&1 → swap → [3,1,5,8]',
        'Pass 3: 3&1 → swap → [1,3,5,8] — sorted',
      ],
    },
    complexity: {
      time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
      space: 'O(1)',
    },
    pros: ['Very easy to understand and code', 'In-place (no extra array)', 'Stable sort'],
    cons: ['Extremely slow on large inputs', 'Many redundant comparisons', 'Not used in production systems'],
  },
  'merge-sort': {
    what: 'Merge Sort uses divide-and-conquer: split the array in half until each piece has one element, then merge sorted halves back together.',
    why: 'It guarantees O(n log n) performance and is predictable — ideal when stable, efficient sorting is required on large datasets.',
    applications: [
      'Sorting large files and database merge operations',
      'External sorting when data does not fit in memory',
      'Foundation for timsort (used in Python/Java)',
    ],
    steps: [
      'If the segment has one element, it is already sorted.',
      'Find the middle index and split into left and right halves.',
      'Recursively sort the left half.',
      'Recursively sort the right half.',
      'Merge two sorted halves into one sorted segment using two pointers.',
      'Continue until the entire array is merged.',
    ],
    dryRun: {
      input: '[38, 27, 43, 3]',
      trace: [
        'Split → [38,27] | [43,3]',
        'Split → [38] [27] | [43] [3]',
        'Merge → [27,38] | [3,43]',
        'Merge → [3,27,38,43]',
      ],
    },
    complexity: {
      time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
      space: 'O(n)',
    },
    pros: ['Consistent O(n log n)', 'Stable sorting', 'Great for linked lists and parallel merge'],
    cons: ['Uses extra memory for merging', 'Slower constants than quicksort for in-memory arrays'],
  },
  'binary-search': {
    what: 'Binary Search finds a target in a sorted array by comparing it with the middle element and discarding half the search space each time.',
    why: 'It reduces search time from linear O(n) to logarithmic O(log n), which is essential for large sorted datasets.',
    applications: [
      'Looking up words in a dictionary or index',
      'Database index lookups (B-tree nodes)',
      'Finding boundaries in sorted logs, prices, or timestamps',
    ],
    steps: [
      'Set low = 0 and high = last index.',
      'While low ≤ high, compute mid = (low + high) // 2.',
      'If array[mid] equals target, return mid.',
      'If target < array[mid], search the left half (high = mid − 1).',
      'Else search the right half (low = mid + 1).',
      'If the loop ends, the target is not present.',
    ],
    dryRun: {
      input: 'arr = [2,5,8,12,16,23,38], target = 16',
      trace: [
        'mid=3 → arr[3]=12 < 16 → search right',
        'low=4, high=6 → mid=5 → arr[5]=23 > 16 → search left',
        'low=4, high=4 → mid=4 → arr[4]=16 ✓ found',
      ],
    },
    complexity: {
      time: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
      space: 'O(1) iterative / O(log n) recursive',
    },
    pros: ['Extremely fast on sorted data', 'Simple iterative implementation', 'Foundation for many algorithms'],
    cons: ['Requires sorted input', 'Not for linked lists without random access', 'Updates may need re-sorting'],
  },
  bfs: {
    what: 'Breadth-First Search explores a graph layer by layer starting from a source node, visiting all neighbors at distance k before distance k+1.',
    why: 'BFS finds shortest paths in unweighted graphs and is used whenever you need level-order exploration.',
    applications: [
      'Shortest path in unweighted social/network graphs',
      'Web crawlers exploring links level by level',
      'Puzzle solvers (e.g., minimum moves in Rubik-style states)',
    ],
    steps: [
      'Enqueue the start node and mark it visited.',
      'While the queue is not empty, dequeue the front node.',
      'Process the node (add to traversal order).',
      'For each unvisited neighbor, mark visited and enqueue.',
      'Repeat until the queue is empty.',
      'Optional: track parent pointers to reconstruct paths.',
    ],
    dryRun: {
      input: 'Graph: A—B,C | B—D | C—E | start A',
      trace: [
        'Queue: [A] → visit A',
        'Enqueue B,C → Queue: [B,C]',
        'Visit B → enqueue D → Queue: [C,D]',
        'Visit C → enqueue E → Order: A,B,C,D,E',
      ],
    },
    complexity: {
      time: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
      space: 'O(V)',
    },
    pros: ['Shortest path in unweighted graphs', 'Systematic level-order exploration', 'Works on directed & undirected graphs'],
    cons: ['High memory for wide graphs', 'Not optimal for weighted shortest paths', 'Needs visited tracking'],
  },
  dijkstra: {
    what: "Dijkstra's algorithm computes the shortest path from a source node to all other nodes in a graph with non-negative edge weights using a priority-driven greedy approach.",
    why: 'It powers GPS routing, network routing protocols, and any system that needs optimal paths with additive costs.',
    applications: [
      'GPS and map navigation (road networks)',
      'Network routing (OSPF concepts)',
      'Game AI pathfinding on weighted grids',
    ],
    steps: [
      'Set distance[source] = 0 and all others to infinity.',
      'Use a priority queue keyed by tentative distance.',
      'Extract the node with minimum distance.',
      'For each neighbor, relax: if dist[u] + weight < dist[v], update dist[v].',
      'Mark the node as finalized when popped from the queue.',
      'Repeat until all reachable nodes are processed.',
    ],
    dryRun: {
      input: 'A→B(4), A→C(2), C→B(1), B→D(5), start A',
      trace: [
        'dist: A=0, B=∞, C=∞, D=∞',
        'Visit A → C=2, B=4',
        'Visit C → relax B to 3',
        'Visit B → D=8',
        'Shortest A→B = 3 via C',
      ],
    },
    complexity: {
      time: { best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)' },
      space: 'O(V)',
    },
    pros: ['Optimal for non-negative weights', 'Single-source all destinations', 'Well-studied and reliable'],
    cons: ['Fails with negative edges (use Bellman-Ford)', 'Slower than A* when heuristic available', 'Priority queue overhead'],
  },
  'quick-sort': {
    what: 'Quick Sort picks a pivot element, partitions the array so elements smaller than the pivot come before it and larger ones after, then recursively sorts the two partitions.',
    why: 'It is one of the fastest general-purpose sorting algorithms in practice and is widely used in standard libraries (often as introsort hybrid).',
    applications: [
      'Default sort in many language runtimes (with optimizations)',
      'Sorting large in-memory datasets where average speed matters',
      'Selection problems like finding the k-th smallest element (quickselect)',
    ],
    steps: [
      'Choose a pivot (often last element in basic versions).',
      'Scan the array and partition: smaller elements left, larger right.',
      'Swap elements as needed to maintain the partition invariant.',
      'Place the pivot in its final sorted position.',
      'Recursively quick sort the left and right sub-arrays.',
      'Stop when sub-arrays have 0 or 1 element.',
    ],
    dryRun: {
      input: '[10, 80, 30, 90, 40, 50, 70], pivot=70',
      trace: [
        'Partition around 70 → smaller left, larger right',
        'Recurse on [10,30,40,50] and [80,90]',
        'Eventually all segments size 1 → sorted',
      ],
    },
    complexity: {
      time: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
      space: 'O(log n) stack space',
    },
    pros: ['Very fast on average', 'In-place partitioning', 'Cache-friendly access patterns'],
    cons: ['Worst case O(n²) with bad pivots', 'Not stable by default', 'Recursive depth on skewed data'],
  },
  'selection-sort': {
    what: 'Selection Sort divides the array into sorted and unsorted regions. Each pass finds the minimum of the unsorted part and swaps it into the next position.',
    why: 'It minimizes the number of swaps (at most n−1), which can matter when writes are expensive.',
    applications: [
      'Small arrays where simplicity beats overhead',
      'Systems with costly memory writes',
      'Teaching invariant-based sorting',
    ],
    steps: [
      'Mark the first index as the start of the unsorted region.',
      'Scan the unsorted region to find the minimum element.',
      'Swap the minimum with the first unsorted position.',
      'Expand the sorted region by one.',
      'Repeat until the unsorted region is empty.',
    ],
    dryRun: {
      input: '[29, 10, 14, 37, 13]',
      trace: [
        'Min=10 → swap with 29 → [10,29,14,37,13]',
        'Min=13 → swap with 29 → [10,13,14,37,29]',
        'Continue → sorted',
      ],
    },
    complexity: {
      time: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
      space: 'O(1)',
    },
    pros: ['Simple logic', 'At most n−1 swaps', 'In-place'],
    cons: ['Always O(n²) comparisons', 'Not adaptive', 'Slow on large inputs'],
  },
  'insertion-sort': {
    what: 'Insertion Sort maintains a sorted prefix. For each new element, it shifts larger elements right and inserts the key into the correct hole.',
    why: 'It is excellent for nearly sorted data and small arrays — often used as the base case in hybrid sorts like Timsort.',
    applications: [
      'Sorting small chunks in hybrid algorithms',
      'Online sorting as data arrives one item at a time',
      'When data is already mostly sorted',
    ],
    steps: [
      'Consider the first element as a sorted sub-array of size 1.',
      'Pick the next element as the key.',
      'Compare the key with sorted elements from right to left.',
      'Shift larger elements one position to the right.',
      'Insert the key into the vacated position.',
      'Repeat until the whole array is sorted.',
    ],
    dryRun: {
      input: '[12, 11, 13, 5, 6]',
      trace: [
        'Insert 11 → shift 12 → [12,12,13,5,6] → place 11 → [11,12,13,5,6]',
        'Insert 5 → shifts → [5,11,12,13,6]',
        'Insert 6 → [5,6,11,12,13]',
      ],
    },
    complexity: {
      time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
      space: 'O(1)',
    },
    pros: ['Fast on nearly sorted input', 'Stable', 'Simple and in-place', 'Online algorithm'],
    cons: ['Slow on random large data', 'Many shifts for descending order', 'Not used alone at scale'],
  },
  'linear-search': {
    what: 'Linear Search checks every element in order from start to end until the target is found or the list is exhausted.',
    why: 'It works on any list — sorted or unsorted — and is the baseline search every programmer learns first.',
    applications: [
      'Small or unsorted collections',
      'Linked lists without random access',
      'Finding items in UI lists or logs sequentially',
    ],
    steps: [
      'Start at index 0.',
      'Compare the current element with the target.',
      'If equal, return the index.',
      'Otherwise move to the next index.',
      'If the end is reached, report not found.',
    ],
    dryRun: {
      input: 'arr = [4,2,7,1,9], target = 7',
      trace: ['i=0: 4≠7', 'i=1: 2≠7', 'i=2: 7=7 ✓ found at index 2'],
    },
    complexity: {
      time: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
      space: 'O(1)',
    },
    pros: ['Works on unsorted data', 'Trivial to implement', 'No preprocessing needed'],
    cons: ['Slow on large arrays', 'Not suitable when binary search is possible', 'Must scan worst case entirely'],
  },
  dfs: {
    what: 'Depth-First Search explores a graph by going as deep as possible along a branch before backtracking, typically using a stack (or recursion).',
    why: 'DFS is essential for cycle detection, topological sorting, connected components, and maze solving.',
    applications: [
      'Detecting cycles in dependency graphs',
      'Topological sort of course prerequisites',
      'Solving mazes and puzzle state spaces',
      'Finding connected components',
    ],
    steps: [
      'Push the start node onto a stack and mark visited when popped.',
      'Pop a node and process it.',
      'For each unvisited neighbor, push onto the stack.',
      'Repeat until the stack is empty.',
      'Backtracking happens implicitly when deeper paths finish.',
    ],
    dryRun: {
      input: 'Graph from A, same as BFS demo',
      trace: [
        'Stack [A] → visit A → push C,B',
        'Pop B → visit B → push D',
        'Pop D → … depth-first order differs from BFS',
      ],
    },
    complexity: {
      time: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
      space: 'O(V)',
    },
    pros: ['Low memory vs BFS on deep graphs', 'Natural for recursion', 'Great for path/cycle problems'],
    cons: ['Not shortest path in unweighted graphs', 'Can get lost in deep branches', 'Order depends on neighbor ordering'],
  },
}

export function getAlgorithm(id) {
  return ALGORITHMS.find((a) => a.id === id)
}

export function getAlgorithmContent(id) {
  return ALGORITHM_CONTENT[id]
}
