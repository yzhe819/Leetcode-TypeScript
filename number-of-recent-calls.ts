const limit = 3000

class RecentCounter {
    private queue: number[]
    private pointer: number
    constructor() {
        this.queue = []
        this.pointer = 0
    }

    ping(t: number): number {
        this.queue.push(t)
        this.pointer = t - limit
        while (this.queue[0] < this.pointer) {
            this.queue.shift()
        }

        return this.queue.length
    }
}

/**
 * Your RecentCounter object will be instantiated and called as such:
 * var obj = new RecentCounter()
 * var param_1 = obj.ping(t)
 */