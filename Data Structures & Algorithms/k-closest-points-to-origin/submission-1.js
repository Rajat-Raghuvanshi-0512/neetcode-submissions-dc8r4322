class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(arr, k) {
        let q = new MaxPriorityQueue(x => x[0])
        for (let i = 0; i < arr.length; i++) {
            let dis = Math.sqrt(Math.pow(arr[i][0] - 0, 2) + Math.pow(arr[i][1] - 0, 2))
            q.push([dis, arr[i]])
            if (q.size() > k) {
                q.pop()
            }
        }
        let ans = []
        while (q.size()) {
            ans.push(q.pop()[1])
        }
        return ans
    }
}
