function twoSum(nums: number[], target: number): number[] {
    const map: Map<number, number> = new Map()
    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i)
    }
    for (let i = 0; i < nums.length; i++) {
        const tem = target - nums[i];
        if (map.has(tem)) {
            const another = map.get(tem)
            if (another !== i && !!another) {
                return [i, another]
            }
        }
    }
    return []
};