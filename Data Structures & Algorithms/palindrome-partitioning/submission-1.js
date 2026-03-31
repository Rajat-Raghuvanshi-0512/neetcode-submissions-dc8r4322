class Solution {
    isPalindrome(s) {
        let n = s.length
        let half = Math.floor(n / 2)
        for (let i = 0; i < half; i++) {
            if (s[i] != s[n - i - 1]) {
                return false
            }
        }
        return true
    }
    partition(s) {
        let ans = []
        let self = this
        function backtrack(arr, remainingStr) {
            if (remainingStr.length == 0) {
                ans.push([...arr])
            }
            for (let i = 0; i < remainingStr.length; i++) {
                if (!self.isPalindrome(remainingStr.substring(0, i + 1))) continue
                arr.push(remainingStr.substring(0, i + 1))
                let remStr = remainingStr.substring(i + 1)
                backtrack(arr, remStr)
                arr.pop()
            }
        }
        backtrack([], s)
        return ans;
    }
}
