function lengthOfLongestSubstring(s: string): number {
    const arr: string[] = s.split("")
    const map: Map<string, number> = new Map()
    let max: number = 0
    let start: number = 0

    for (let curr = 0; curr < arr.length; curr++) {
        const item = arr[curr]
        if (map.has(item) && map.get(item) >= start) {
            start = map.get(item) + 1
        }
        map.set(item, curr)
        max = Math.max(max, curr - start + 1)
    }

    return max
};