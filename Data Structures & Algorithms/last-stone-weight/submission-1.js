class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        let heap = new MaxPriorityQueue()
        for (let i = 0; i < stones.length; i++) {
            heap.push(stones[i])
        }
        while (heap.size() > 1) {
            let first = heap.pop()
            let second = heap.pop()
            if (first != second) {
                heap.push(Math.abs(first - second))
            }
        }
        return heap.front() || 0
    }
}
