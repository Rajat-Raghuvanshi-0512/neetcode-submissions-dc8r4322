class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let targetIdx = 0
        for (let i = 0; i < matrix.length; i++) {
            if (matrix[i][matrix[i].length - 1] >= target) {
                targetIdx = i
                break;
            }
        }
        let left = 0
        let right = matrix[targetIdx].length - 1
        while (left <= right) {
            let mid = Math.floor((left + right) / 2)
            if (matrix[targetIdx][mid] == target) {
                return true
            } else if (matrix[targetIdx][mid] < target) {
                left = mid + 1
            } else {
                right = mid - 1
            }
        }
        return false
    }
}
