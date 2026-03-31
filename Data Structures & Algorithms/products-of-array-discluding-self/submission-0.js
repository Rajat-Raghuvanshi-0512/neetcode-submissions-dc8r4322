class Solution {
    productExceptSelf(nums) {
        let prefixProduct = [nums[0]]
        let suffixProduct = new Array(nums.length)
        suffixProduct[suffixProduct.length - 1] = nums[nums.length - 1]
        for (let i = 1; i < nums.length; i++) {
            prefixProduct[i] = prefixProduct[i - 1] * nums[i]
        }
        for (let i = nums.length - 2; i >= 0; i--) {
            suffixProduct[i] = suffixProduct[i + 1] * nums[i]
        }
        let ans = new Array(nums.length).fill(0)
        for (let i = 0; i < nums.length; i++) {
            ans[i] = (i - 1 >= 0 ? prefixProduct[i - 1] : 1) * (i + 1 < nums.length ? suffixProduct[i + 1] : 1)
        }
        return ans;
    }
}
