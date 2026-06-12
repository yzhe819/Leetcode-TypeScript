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

function findTilt(root: TreeNode | null): number {
    const [_, sum] = rec(root)
    return sum
};

// 1. sum of all the child node and itself
// 2. sum of tilt from this node
function rec(root: TreeNode | null): [number, number] {
    if (!root) return [0, 0]

    const [l1, l2] = rec(root.left)
    const [r1, r2] = rec(root.right)

    const vSum = l1 + r1 + root.val
    const tilt = Math.abs(l1 - r1)
    const tSum = l2 + r2 + tilt

    return [vSum, tSum]
}