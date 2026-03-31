class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findPivot(arr) {
        let left = 0
        let right = arr.length - 1
        while (left < right) {
            let mid = left + Math.floor((right - left) / 2)
            if (arr[mid] > arr[right]) {
                left = mid + 1
            } else {
                right = mid
            }
        }
        return right
    }
    findElement(arr, pivot, target) {
        let n = arr.length
        let left = 0
        let right = n - 1
        while (left <= right) {
            let mid = left + Math.floor((right - left) / 2)
            let realMid = (mid + pivot) % n
            if (arr[realMid] == target) {
                return realMid
            }
            if (arr[realMid] > target) {
                right = mid - 1
            } else {
                left = mid + 1
            }
        }
        return -1
    }
    search(nums, target) {
        let pivot = this.findPivot(nums)
        let ans = this.findElement(nums, pivot, target)
        return ans
    }
}
