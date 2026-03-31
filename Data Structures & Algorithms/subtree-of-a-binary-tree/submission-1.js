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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSameTree(t1, t2) {
        if (!t2 && !t1) return true;
        if (!t1 || !t2) return false;
        if (t1.val != t2.val) {
            return false
        }
        let leftSame = this.isSameTree(t1.left, t2.left)
        let rightSame = this.isSameTree(t1.right, t2.right)
        return leftSame && rightSame
    }
    isSubtree(root, subRoot) {
        let isSame = false

        const traverse = (node) => {
            if (isSame) return;
            if (!node) return

            if (node.val === subRoot.val) {
                isSame = this.isSameTree(node, subRoot)
            }
            traverse(node.left)
            traverse(node.right)
        }

        traverse(root)
        return isSame;
    }
}
