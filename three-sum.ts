function threeSum(nums: number[]): number[][] {
    const result: number[][] = []
    let arr: number[] = nums.sort((a, b) => a - b)
    let left, right

    for (let i = 0; i < arr.length; i++) {
        if (i > 0 && arr[i] === arr[i - 1]) continue
        if (arr[i] > 0) break
        left = i + 1
        right = arr.length - 1
        while (left < right) {
            const cal = arr[i] + arr[left] + arr[right]
            if (cal === 0) {
                result.push([arr[i], arr[left], arr[right]])
                while (left < right && arr[left] === arr[left + 1]) left++
                while (left < right && arr[right] === arr[right - 1]) right--
                left++
                right--
            } else if (cal < 0) {
                left++
            } else {
                right--
            }
        }
    }

    return result
};