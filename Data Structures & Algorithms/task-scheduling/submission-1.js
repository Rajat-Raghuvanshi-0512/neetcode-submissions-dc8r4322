class Solution {
    leastInterval(tasks, n) {
        let arr = new Array(26).fill(0)
        let max = -Infinity

        for (let task of tasks) {
            let idx = (task.charCodeAt(0) - 'A'.charCodeAt(0))
            arr[idx] += 1
            max = Math.max(max, arr[idx])
        }

        let count = 0
        for (let i = 0; i < 26; i++) {
            if (max == arr[i]) count++
        }

        let cycle = ((n + 1) * (max - 1)) + count
        return tasks.length > cycle ? tasks.length : cycle
    }
}
