function majorityElement(nums: number[]): number {
    if (nums.length === 1) return nums[0]

    const map: Map<number, number> = new Map()
    for (const num of nums) {
        if (map.has(num)) {
            const count = map.get(num)
            if (count + 1 > nums.length / 2) return num
            map.set(num, count + 1)
        } else {
            map.set(num, 1)
        }
    }
    return -1
};