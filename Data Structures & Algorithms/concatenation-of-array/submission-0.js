class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const a = [...nums]
        return nums.concat(a)
        
    }
}
