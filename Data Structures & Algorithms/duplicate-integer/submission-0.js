class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let x = new Set()
        for(let i = 0; i < nums.length; i++) {
            if(x.has(nums[i])) {
                return true
            }
            x.add(nums[i])
        }
        return false
    }
}
