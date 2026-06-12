class MinStack {
    private stack: number[]
    private min: number | null
    private end: Node

    constructor() {
        this.stack = []
        this.min = null
    }

    push(val: number): void {
        if (this.min === null) {
            this.min = val
            this.end = new Node(val, null, null)
        } else {
            this.stack.push(this.min)
            this.min = Math.min(val, this.min)
            const node = new Node(val, this.end, null)
            this.end = node
        }
    }

    pop(): void {
        const node = this.end
        this.end = node.prev
        if (this.end) this.end.next = null
        const newMin = this.stack.pop()
        this.min = newMin !== undefined ? newMin : null
    }

    top(): number {
        const node = this.end
        return node.val

    }

    getMin(): number {
        return this.min
    }
}

class Node {
    public val: number
    public prev: Node
    public next: Node

    constructor(val: number, prev: Node | null, next: Node | null) {
        this.val = val
        this.prev = prev
        this.next = next
    }
}

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(val)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */