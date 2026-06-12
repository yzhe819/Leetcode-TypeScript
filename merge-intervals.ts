function merge(intervals: number[][]): number[][] {
    const result: number[][] = []

    intervals = intervals.sort((a, b) => a[0] - b[0])

    let start = intervals[0][0]
    let end = intervals[0][1]
    for (let i = 0; i < intervals.length; i++) {
        const item = intervals[i]
        if (item[0] <= end) {
            end = Math.max(end, item[1])
        } else {
            result.push([start, end])
            start = item[0]
            end = item[1]
        }
    }
    result.push([start, end])
    return result
};