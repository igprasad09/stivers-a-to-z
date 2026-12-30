/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
    let map = new Map();
    let set = new Set();
    for(num of nums){
        map.set(num, (map.get(num) || 0) + 1);
        if(map.get(num) > nums.length/3){
            set.add(num)
        }
    }
    return [...set]
};