class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        let ans = []
        function backtrack(tg, path, start) {
            if (tg == 0) {
                ans.push([...path])
                return
            }
            if (tg < 0) {
                return
            }
            for (let i = start; i < nums.length; i++) {
                path.push(nums[i])
                backtrack(tg - nums[i], path, i)
                path.pop()
            }
        }
        backtrack(target, [], 0)
        return ans;
    }
}
