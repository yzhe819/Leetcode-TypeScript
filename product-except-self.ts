function productExceptSelf(nums: number[]): number[] {
    let current = 1
    const left: number[] = []
    const right: number[] = []
    const result: number[] = []

    for (let i = 0; i < nums.length; i++) {
        if (i === 0) {
            left.push(1)
        } else {
            current = current * nums[i - 1]
            left.push(current)
        }
    }

    current = 1

    for (let i = nums.length - 1; i >= 0; i--) {
        if (i === nums.length - 1) {
            right.push(1)
        } else {
            current = current * nums[i + 1]
            right.push(current)
        }
    }

    for (let i = 0; i < nums.length; i++) {
        const res = left[i] * right[nums.length - i - 1]
        result.push(res)
    }


    return result
};