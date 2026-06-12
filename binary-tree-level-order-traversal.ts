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

function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return []

    const queue: TreeNode[] = [] // fifo
    const result: number[][] = []
    let tem: number[] = []

    // push the root into the queue
    queue.push(root)

    while (queue.length > 0) {
        const list: TreeNode[] = []
        while (queue.length > 0) {
            const node = queue.shift()
            const arr = [node?.left ?? null, node?.right ?? null].filter((item) => !!item)
            tem.push(node.val)

            for (const item of arr) {
                list.push(item)
            }

        }

        for (const item of list) {
            queue.push(item)
        }


        result.push(tem)
        tem = []
    }

    return result
};