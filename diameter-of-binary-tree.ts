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

let max = -1

function diameterOfBinaryTree(root: TreeNode | null): number {
    if (!root) return 0
    max = -1
    rec(root)
    return max
};

function rec(root: TreeNode | null): number {
    if (!root) return 0
    const left = rec(root.left)
    const right = rec(root.right)

    max = Math.max(left + right, max)
    return Math.max(left, right) + 1
}