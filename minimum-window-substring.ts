function minWindow(s: string, t: string): string {
    const arr: string[] = s.split("")
    const map: Map<string, number> = new Map()
    let left = 0, right = 0
    let res: string | null = null
    let count = 0 // count is used for check how many element match the requirement within the window
    let type = 0 // used to check how many type char exists in t

    for (let i = 0; i < t.length; i++) {
        const item = t[i]
        if (map.has(item)) {
            map.set(item, map.get(item) + 1)
        } else {
            map.set(item, 1)
            type++
        }
    }

    while (right < arr.length) {
        const item = arr[right]
        if (map.has(item)) {
            map.set(item, map.get(item) - 1)
            if (map.get(item) === 0) count++
        }

        while (count === type) {
            // record the res
            res = !res || right - left + 1 < res.length ?
                s.slice(left, right + 1) : res
            const tem = arr[left]
            if (map.has(tem)) {
                map.set(tem, map.get(tem) + 1)
                if (map.get(tem) > 0) count--
            }

            left++
        }

        right++
    }

    return !res ? "" : res;
};