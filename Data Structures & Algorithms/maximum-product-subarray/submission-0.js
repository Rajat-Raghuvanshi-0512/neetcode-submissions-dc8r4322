class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(arr) {
        let n = arr.length
        let currMin = arr[0]
        let currMax = arr[0];
        let max = arr[0]
        for (let i = 1; i < n; i++) {
            let tempMin = currMin
            currMin = Math.min(currMin * arr[i], currMax * arr[i], arr[i])
            currMax = Math.max(tempMin * arr[i], currMax * arr[i], arr[i])
            max = Math.max(currMax, max)
        }
        return max
    }
}
