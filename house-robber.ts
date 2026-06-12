function rob(nums: number[]): number {
    if (nums.length <= 2) {
        return Math.max(...nums)
    }

    const arr: number[] = new Array(nums.length).fill(0);

    // init condition
    arr[0] = nums[0]
    arr[1] = Math.max(nums[1], nums[0])

    for (let i = 2; i < nums.length; i++) {
        arr[i] = Math.max(arr[i - 1], arr[i - 2] + nums[i])
    }

    return arr[arr.length - 1]
};