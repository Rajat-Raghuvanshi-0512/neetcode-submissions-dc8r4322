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
     * @return {boolean}
     */
    isBalanced(root) {
        let balanced = true
        function traverse(node) {
            if (!node) return 0
            let leftHeight = traverse(node.left)
            let rightHeight = traverse(node.right)
            if (Math.abs(leftHeight - rightHeight) > 1) {
                balanced = false
            }
            return 1 + Math.max(leftHeight, rightHeight)
        }
        traverse(root)
        return balanced
    }
}
