class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isalnum(x) {
        let ascii = x.charCodeAt(0)
        if ((ascii >= 97 && ascii <= 123) || (ascii >= 65 && ascii <= 91) || (ascii >= 48 && ascii <= 57)) {
            return true
        }
        return false
    }
    isPalindrome(s) {
        let left = 0
        let right = s.length - 1
        while (left < right) {
            while (left < s.length && !this.isalnum(s[left])) left++
            while (right >= 0 && !this.isalnum(s[right])) right--
            if (left < s.length && right >= 0 && s[left].toLowerCase() != s[right].toLowerCase()) return false
            left++
            right--
        }
        return true;
    }
}
