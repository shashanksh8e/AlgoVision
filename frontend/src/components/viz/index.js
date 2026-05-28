import BubbleSortViz from './BubbleSortViz'
import MergeSortViz from './MergeSortViz'
import QuickSortViz from './QuickSortViz'
import SelectionSortViz from './SelectionSortViz'
import InsertionSortViz from './InsertionSortViz'
import BinarySearchViz from './BinarySearchViz'
import LinearSearchViz from './LinearSearchViz'
import BfsViz from './BfsViz'
import DfsViz from './DfsViz'
import DijkstraViz from './DijkstraViz'

export const VISUALIZERS = {
  'bubble-sort': BubbleSortViz,
  'merge-sort': MergeSortViz,
  'quick-sort': QuickSortViz,
  'selection-sort': SelectionSortViz,
  'insertion-sort': InsertionSortViz,
  'binary-search': BinarySearchViz,
  'linear-search': LinearSearchViz,
  bfs: BfsViz,
  dfs: DfsViz,
  dijkstra: DijkstraViz,
}
