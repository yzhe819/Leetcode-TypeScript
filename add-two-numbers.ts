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

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    return helper(l1, l2, 0)
};


function helper(l1: ListNode | null, l2: ListNode | null, carry: number): ListNode | null {
    if (!l1 && !l2 && carry === 0) return null

    const sum = (l1?.val ?? 0) + (l2?.val ?? 0) + carry

    const result = new ListNode(sum % 10, helper(l1?.next, l2?.next, Math.floor(sum / 10)))

    return result

};