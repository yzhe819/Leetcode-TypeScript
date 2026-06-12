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

function reverseBetween(head: ListNode | null, left: number, right: number): ListNode | null {
    if (!head || !head.next || left === right) return head

    if (left > 1) {
        head.next = reverseBetween(head.next, left - 1, right - 1)
        return head
    }

    const [reversed] = reverseN(head, right - left + 1);
    return reversed;
};

function reverseN(head: ListNode | null, n: number): [ListNode | null, ListNode | null] {
    if (n === 1) {
        const tail = head!.next;
        return [head, tail];
    }

    const [reversed, tail] = reverseN(head!.next, n - 1);
    head!.next!.next = head;
    head!.next = tail;

    return [reversed, tail];
}