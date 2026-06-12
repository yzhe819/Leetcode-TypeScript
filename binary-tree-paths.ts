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

function binaryTreePaths(root: TreeNode | null): string[] {

    return rec(root)
};

function rec(root: TreeNode | null): string[] {
    if (!root) return []
    if (!root.left && !root.right) return [root.val.toString()]

    const left = rec(root.left)
    const right = rec(root.right)

    const result = [...left, ...right].map((s) => root.val + "->" + s)

    return result
}