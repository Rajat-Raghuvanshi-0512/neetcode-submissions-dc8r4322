class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let n = board.length
        let m = board[0].length
        let ans = false
        function traverse(i, j, idx) {
            if (i >= n || j >= m) { return; }
            if (board[i][j] == "#") { return; };
            if (board[i][j] != word[idx]) { return; }
            if (idx == word.length - 1) {
                ans = true;
                return;
            }
            let temp = board[i][j]
            board[i][j] = '#'
            if (i < n - 1) {
                traverse(i + 1, j, idx + 1)
            }
            if (j < m - 1) {
                traverse(i, j + 1, idx + 1)
            }
            if (i > 0) {
                traverse(i - 1, j, idx + 1)
            }
            if (j > 0) {
                traverse(i, j - 1, idx + 1)
            }
            board[i][j] = temp
        }
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                if (board[i][j] == word[0])
                    traverse(i, j, 0)
            }
        }
        return ans;
    }
}
