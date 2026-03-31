class Solution {
    partition(s) {
        function isPalindrome(s) {
            let n = s.length
            let half = Math.floor(n / 2)
            for (let i = 0; i < half; i++) {
                if (s[i] != s[n - i - 1]) {
                    return false
                }
            }
            return true
        }
        let ans = []
        function backtrack(arr, remainingStr) {
            if (remainingStr.length == 0) {
                ans.push([...arr])
            }
            for (let i = 0; i < remainingStr.length; i++) {
                if (!isPalindrome(remainingStr.substring(0, i + 1))) continue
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
