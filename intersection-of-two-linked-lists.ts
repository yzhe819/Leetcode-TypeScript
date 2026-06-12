/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function getIntersectionNode(headA: ListNode | null, headB: ListNode | null): ListNode | null {
    let l1 = 0, l2 = 0
    let node1 = headA, node2 = headB
    while (node1) {
        node1 = node1.next
        l1++
    }

    while (node2) {
        node2 = node2.next
        l2++
    }

    node1 = headA
    node2 = headB

    if (l1 > l2) {
        for (let i = 0; i < l1 - l2; i++) {
            node1 = node1.next
        }
    } else if (l2 > l1) {
        for (let i = 0; i < l2 - l1; i++) {
            node2 = node2.next
        }
    }

    let count = Math.min(l1, l2)
    while (count > 0) {
        if (node1 === node2) {
            return node1
        }

        node1 = node1.next
        node2 = node2.next
        count--
    }

    return null
};