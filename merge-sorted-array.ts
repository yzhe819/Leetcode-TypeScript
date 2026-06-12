/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let i = nums1.length - 1 // index
    while (m > 0 || n > 0) {
        const val1 = m > 0 ? nums1[m - 1] : -Infinity;
        const val2 = n > 0 ? nums2[n - 1] : -Infinity;
        if (val1 > val2) {
            nums1[i--] = nums1[--m];
        } else {
            nums1[i--] = nums2[--n];
        }
    }
};