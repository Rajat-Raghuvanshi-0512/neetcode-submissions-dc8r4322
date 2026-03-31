class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.heap = new MinPriorityQueue()
        this.k = k;
        for (let i = 0; i < nums.length; i++) {
            this.heap.push(nums[i])
            if (this.heap.size() > k) {
                this.heap.pop()
            }
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        this.heap.push(val)
        if (this.heap.size() > this.k) {
            this.heap.pop()
        }
        return this.heap.front()
    }
}
