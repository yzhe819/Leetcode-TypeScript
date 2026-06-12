function groupAnagrams(strs: string[]): string[][] {
    const map: Map<string, string[]> = new Map()
    for (let i = 0; i < strs.length; i++) {
        const tem = strs[i].split("").sort().join("")
        if (map.has(tem)) {
            const arr = map.get(tem)
            if (!arr) {
                continue
            }
            arr.push(strs[i])
            map.set(tem, arr)
        } else {
            map.set(tem, [strs[i]])
        }
    }
    const res = Array.from(map).map(a => a[1])
    return res
};