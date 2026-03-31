/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        if (!root) return 0
        let depth = 0
        function traverse(root, d) {
            if (!root) return
            depth = Math.max(depth, d)
            traverse(root.left, d + 1)
            traverse(root.right, d + 1)
        }
        traverse(root, depth)
        return depth + 1
    }
}
