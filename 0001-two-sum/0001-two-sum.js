/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
     let hashTable = new Map();
    for(let i=0; i<nums.length; i++){
        hashTable.set(nums[i], i);
    }
    for(let i=0; i<nums.length; i++){
        findingValue = target - nums[i];
       if(hashTable.has(findingValue) && i != hashTable.get(findingValue)){
            return [i, hashTable.get(findingValue)]
        }
    }
};