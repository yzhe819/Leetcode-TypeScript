/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function isSymmetric(root: TreeNode | null): boolean {
    if (!root) return true
    return rec(root.left, root.right)
};

function rec(left: TreeNode | null, right: TreeNode | null): boolean {
    if (!left && !right) return true // empty node must be true
    if ((!left && !!right) || (!!left && !right)) return false // one is empty, but another is not

    const outer = rec(left.left, right.right)
    const inner = rec(left.right, right.left)

    // current
    const curr = left.val === right.val
    return curr && outer && inner
}