class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        let ans = []
        nums.sort()
        function backtrack(arr, start) {
            ans.push([...arr])
            for (let i = start; i < nums.length; i++) {
                if (i > 0 && start != i && nums[i] == nums[i - 1]) continue
                arr.push(nums[i])
                backtrack(arr, i + 1)
                arr.pop()
            }
        }
        backtrack([], 0)
        return ans;
    }
}
