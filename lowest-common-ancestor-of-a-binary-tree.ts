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

function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
    const result = rec(root, p, q)
    return result.node
};

function rec(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): {
    p: boolean, // p exist
    q: boolean, // q exist
    node: TreeNode | null
} {
    // for all the leaf node, cannot be the lca
    if (!root) return {
        p: false,
        q: false,
        node: null
    }

    const left = rec(root.left, p, q)
    const right = rec(root.right, p, q)

    // already found the lca, no need to search
    if (!!left.node || !!right.node) return {
        p: false,
        q: false,
        node: left.node || right.node
    }

    const check = (left.p || right.p)
        && (left.q || right.q)
        || (!!left.p && root.val === q.val) // q is the current node, and p within q's children node
        || (!!left.q && root.val === p.val)
        || (!!right.p && root.val === q.val)
        || (!!right.q && root.val === p.val)

    // this node is the lca
    if (check) return {
        p: false,
        q: false,
        node: root
    }

    // not find the lca, just check the current node if match the p or q
    return {
        p: root.val === p.val || left.p || right.p,
        q: root.val === q.val || left.q || right.q,
        node: null
    }
}