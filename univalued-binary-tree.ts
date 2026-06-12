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

function isUnivalTree(root: TreeNode | null): boolean {
    return rec(root)
};

function rec(root: TreeNode | null): boolean {
    if (!root || (!root.left && !root.right)) return true
    if (!root.left) return rec(root.right) && root.right.val === root.val
    if (!root.right) return rec(root.left) && root.left.val === root.val
    return rec(root.left) && rec(root.right) && root.right.val === root.val && root.left.val === root.val
}