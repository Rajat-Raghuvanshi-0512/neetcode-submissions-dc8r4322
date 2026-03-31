class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let ans = []
        candidates.sort()
        function backtrack(tg, path, start) {
            if (tg < 0) return;
            if (tg == 0) {
                ans.push([...path])
                return
            }
            for (let i = start; i < candidates.length; i++) {
                if (i > 0 && start != i && candidates[i] == candidates[i - 1]) continue;
                path.push(candidates[i])
                backtrack(tg - candidates[i], path, i + 1)
                path.pop()
            }
        }
        backtrack(target, [], 0)
        return ans;
    }
}
