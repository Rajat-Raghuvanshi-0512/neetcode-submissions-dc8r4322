class MinHeap {
    heapifyUp(i) {
        let parentIndex = Math.floor((i - 1) / 2)
        if (parentIndex < 0) return;
        if (this.heap[parentIndex].freq > this.heap[i].freq) {
            [this.heap[parentIndex], this.heap[i]] = [this.heap[i], this.heap[parentIndex]]
        }
        this.heapifyUp(parentIndex)
    }
    heapifyDown(i) {
        let n = this.heap.length
        let leftChildIndx = i * 2 + 1
        let rightChildIndx = i * 2 + 2
        let min = i
        if (leftChildIndx < n && this.heap[leftChildIndx].freq < this.heap[min].freq) {
            min = leftChildIndx
        }
        if (rightChildIndx < n && this.heap[rightChildIndx].freq < this.heap[min].freq) {
            min = rightChildIndx
        }
        if (min != i) {
            [this.heap[min], this.heap[i]] = [this.heap[i], this.heap[min]]
            this.heapifyDown(min)
        }
    }
    constructor() {
        this.heap = []
    }
    insert(val) {
        this.heap.push(val)
        this.heapifyUp(this.heap.length - 1)
        console.log(this.heap)
    }
    extract() {
        if (!this.heap.length) return
        let temp = this.heap[0]
        this.heap[0] = this.heap[this.heap.length - 1]
        this.heap.pop()
        this.heapifyDown(0)
        return temp
    }
}
class Solution {
    topKFrequent(nums, k) {
        let map = {}
        let pq = new MinHeap()
        for (let i = 0; i < nums.length; i++) {
            if (!map[nums[i]]) {
                map[nums[i]] = 0
            }
            map[nums[i]] += 1
        }
        for (let key in map) {
            pq.insert({ val: Number(key), freq: map[key] })
            if (pq.heap.length > k) {
                pq.extract()
            }
        }
        let ans = []
        while (k--) {
            ans.push(pq.extract().val)
        }
        return ans;
    }
}
