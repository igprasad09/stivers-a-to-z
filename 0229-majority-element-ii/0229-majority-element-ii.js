/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
    let map = new Map();
    for(num of nums){
        map.set(num, (map.get(num) || 0) + 1);
    }
    let ans = [];
    for([key, value] of map){
        if(value > (nums.length)/3){
            ans.push(key)
        }
    }
    return ans
};