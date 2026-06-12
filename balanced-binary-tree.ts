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

function isBalanced(root: TreeNode | null): boolean {
    return depth(root) >= 0 // is balance or not
};

function depth(root: TreeNode | null): number {
    if (!root) return 0

    const left = depth(root.left)
    const right = depth(root.right)

    // not balance exist
    if (Math.abs(left - right) > 1 || left < 0 || right < 0) return -1
    return Math.max(left, right) + 1
}