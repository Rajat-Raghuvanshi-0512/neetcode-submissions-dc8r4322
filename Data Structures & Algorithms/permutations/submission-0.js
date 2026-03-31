class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        let ans = []
        function backtrack(arr) {
            if (arr.length == nums.length) {
                ans.push([...arr])
            }
            for (let i = 0; i < nums.length; i++) {
                if (arr.includes(nums[i])) continue
                arr.push(nums[i])
                backtrack(arr)
                arr.pop()
            }
        }
        backtrack([])
        return ans
    }
}
