class FrequencyTracker {
    private map: Map<number, number> = new Map()
    private revMap: Map<number, number> = new Map() // how many number have this frequency
    constructor() {
        this.map = new Map()
        this.revMap = new Map()
    }

    add(number: number): void {
        if (this.map.has(number) && this.map.get(number)! > 0) {
            let count = this.map.get(number) ?? 0
            this.map.set(number, count + 1)
            const size = this.revMap.get(count) ?? 0
            this.revMap.set(count, size - 1)
            const size2 = this.revMap.get(count + 1) ?? 0
            this.revMap.set(count + 1, size2 + 1)
        } else {
            this.map.set(number, 1)
            const size = this.revMap.get(1) ?? 0
            this.revMap.set(1, size + 1)
        }
    }

    deleteOne(number: number): void {
        if (this.map.has(number)) {
            const count = this.map.get(number) ?? 0
            this.map.set(number, count - 1)
            const size = this.revMap.get(count) ?? 0
            this.revMap.set(count, size - 1)
            if (count - 1 > 0) {
                const size2 = this.revMap.get(count - 1) ?? 0
                this.revMap.set(count - 1, size2 + 1)
            }
        } else {
            // do nothing here
        }
    }

    hasFrequency(frequency: number): boolean {
        if (this.revMap.has(frequency)) {
            const count = this.revMap.get(frequency) ?? 0
            if (count > 0) {
                return true
            }
        }
        return false
    }
}