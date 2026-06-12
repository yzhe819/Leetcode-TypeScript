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

function isPalindrome(head: ListNode | null): boolean {
    if (!head || !head.next) return true

    let slow = head, fast = head
    while (fast.next && fast.next.next) {
        slow = slow.next!
        fast = fast.next.next
    }

    let n1 = head
    let n2 = rec(slow.next)

    while (n2) {
        if (n1.val !== n2.val) {
            return false
        }

        n2 = n2.next
        n1 = n1.next
    }

    return true

};


function rec(root: ListNode | null): ListNode | null {
    if (!root || !root.next) return root

    const next = root.next
    const res = rec(root.next)
    next.next = root
    root.next = null

    return res
}