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

/**
 Do not return anything, modify head in-place instead.
 */
function reorderList(head: ListNode | null): void {
    let fast = head, slow = head
    while (true) {
        let tem = fast.next
        if (!tem) break
        tem = tem.next
        if (!tem) break

        fast = tem
        slow = slow.next
    }

    let mid = slow
    let tail = mid.next
    mid.next = null // break the entire list


    // reverse the order of the tail part
    const order = reverseOrder(tail)

    if (!order) return

    let node1 = head
    let node2 = order


    while (true) {
        const next1 = node1.next
        const next2 = node2.next

        node1.next = node2
        node2.next = next1

        if (!next1 || !next2) break

        node1 = next1
        node2 = next2
    }
};


function reverseOrder(head: ListNode | null): ListNode | null {
    if (!head || !head.next) return head

    const next = head.next
    const res = reverseOrder(next)
    next.next = head
    head.next = null
    return res
}