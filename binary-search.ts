function search(nums: number[], target: number): number {
    let left = 0, right = nums.length - 1, mid = 0

    while (left <= right) {
        mid = Math.floor((left + right) / 2)
        if (nums[mid] > target) right = mid - 1
        if (nums[mid] < target) left = mid + 1
        if (nums[mid] == target) return mid
    }

    return -1
};