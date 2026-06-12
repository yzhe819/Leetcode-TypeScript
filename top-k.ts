function topKFrequent(words: string[], k: number): string[] {
    const map: Map<string, number> = new Map()

    for (const word of words) {
        map.set(word, (map.get(word) ?? 0) + 1)
    }

    // frequency from high to low
    // lexicographical order
    const col = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0])).sort((a, b) => b[1] - a[1])
    const result = col.slice(0, k).map(a => a[0])

    return result
};