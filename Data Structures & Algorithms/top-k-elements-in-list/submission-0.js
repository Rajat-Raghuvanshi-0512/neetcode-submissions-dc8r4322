class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map()
        for (let i = 0; i < nums.length; i++) {
            if (!map.has(nums[i])) {
                map.set(nums[i], 0)
            }
            map.set(nums[i], map.get(nums[i]) + 1)
        }
        const uniqueNums = [...map.keys()]
        uniqueNums.sort((a, b) => map.get(b) - map.get(a))
        return uniqueNums.slice(0, k)
    }
}
