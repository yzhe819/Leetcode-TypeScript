class Node {
    public key: number
    public value: number
    public prev: Node | null
    public next: Node | null

    constructor(key: number, value: number, prev: Node | null, next: Node | null) {
        this.key = key
        this.value = value
        this.prev = prev
        this.next = next
    }
}

class LRUCache {
    private map: Map<number, Node>
    private limit: number
    private size: number
    private start: Node | null
    private end: Node | null

    constructor(capacity: number) {
        this.size = 0
        this.limit = capacity
        this.map = new Map()
        this.start = null
        this.end = null
    }

    get(key: number): number {
        const result = this.map.get(key)
        if (!result) return -1

        const node = result
        this.moveNode(node)

        return result.value
    }

    put(key: number, value: number): void {
        // check if this key exist or not
        const result = this.map.get(key)

        if (result) {
            result.value = value
            this.moveNode(result)
            return
        }

        const item = new Node(key, value, null, null)
        this.map.set(key, item)
        // init
        if (!this.start && !this.end) {
            this.start = item
            this.end = item
        } else {
            this.moveNode(item)
        }

        this.size++

        if (this.size > this.limit) {
            // remove the old data
            const remove = this.end
            this.end = remove.prev
            if (this.end) this.end.next = null
            this.map.delete(remove.key)
            this.size--
        }
    }

    moveNode(node: Node) {
        if (node === this.start) return

        const prev = node.prev
        const next = node.next

        if (prev) prev.next = next
        if (next) next.prev = prev
        if (node === this.end) this.end = prev

        node.prev = null
        node.next = this.start
        this.start!.prev = node
        this.start = node
    }


}



/**
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */