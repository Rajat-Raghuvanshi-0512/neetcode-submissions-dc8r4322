class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        let ans = []
        let n = nums.length
        function backtrack(curr, path) {
            ans.push([...path])
            for (let i = curr; i < n; i++) {
                path.push(nums[i])
                backtrack(i + 1, path)
                path.pop()
            }
        }
        backtrack(0, [])
        return ans
    }
}
