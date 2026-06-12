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

function hasCycle(head: ListNode | null): boolean {
    if (!head || !head.next) return false

    let fast = head.next
    let slow = head

    while (true) {
        let tem = fast.next
        if (!tem) return false
        tem = tem.next
        if (!tem) return false

        fast = tem
        slow = slow.next

        // should not compare the val, just compare the obj directly
        if (fast === slow) {
            return true
        }
    }
};