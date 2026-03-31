class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    generateKey(str) {
        let arr = new Array(26).fill(0)
        for (let i = 0; i < str.length; i++) {
            arr[str[i].charCodeAt(0) - 'a'.charCodeAt(0)]++
        }
        return arr.join('#')
    }
    groupAnagrams(strs) {
        const map = new Map()
        for (let i = 0; i < strs.length; i++) {
            let key = this.generateKey(strs[i])
            if (!map.has(key)) {
                map.set(key, [])
            }
            map.get(key).push(strs[i])
        }
        return [...map.values()]
    }
}
