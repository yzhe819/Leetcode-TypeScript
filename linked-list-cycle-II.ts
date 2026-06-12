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

function detectCycle(head: ListNode | null): ListNode | null {
    if (!head || !head.next) return null
    let slow = head, fast = head

    while (true) {
        let tem = fast.next
        if (!tem) return null
        tem = tem.next
        if (!tem) return null

        fast = tem
        slow = slow.next

        if (slow === fast) {
            break;
        }
    }

    fast = head

    while (true) {
        if (slow === fast) {
            return slow
        }

        slow = slow.next
        fast = fast.next
    }


    return null
};