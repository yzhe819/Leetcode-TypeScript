function searchInsert(nums: number[], target: number): number {
    let left = 0, right = nums.length - 1, mid
    while (left <= right) {
        mid = Math.floor((left + right) / 2)
        const num = nums[mid]
        if (num == target) return mid
        if (num < target) left = mid + 1
        if (num > target) right = mid - 1
    }
    return left
};