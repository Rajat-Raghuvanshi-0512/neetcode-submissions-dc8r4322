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
    diameterOfBinaryTree(root) {
        let diameter = 0;
        function traverse(node) {
            if (!node) return 0
            let leftHeight = traverse(node.left)
            let rightHeight = traverse(node.right)
            diameter = Math.max(diameter, leftHeight + rightHeight)
            return 1 + Math.max(leftHeight, rightHeight)
        }
        traverse(root)
        return diameter
    }
}
