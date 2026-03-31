class Solution {
    /**
     * @param {number[]} arr
     * @return {number}
     */
    maxSubArray(arr) {
        let maxSum = arr[0]
        let currSum = arr[0]
        for (let i = 1; i < arr.length; i++) {
            currSum += arr[i]
            maxSum = Math.max(currSum, maxSum, arr[i])
            if (currSum < 0) {
                currSum = 0
            }
        }
        return maxSum
    }
}
