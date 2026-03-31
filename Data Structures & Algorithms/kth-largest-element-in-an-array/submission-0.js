class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        let heap = new MinPriorityQueue()
        for (let item of nums) {
            heap.push(item)
            if (heap.size() > k) {
                heap.pop()
            }
        }
        return heap.front()
    }
}
