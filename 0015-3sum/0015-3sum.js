/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    let map = new Map();
    for(let i=0; i<nums.length; i++){
        map.set(nums[i], i);
    }

    let set = new Set();
    let ans = [];
    for(let i=0; i<nums.length-2; i++){
        for(let j=i+1; j<nums.length-1; j++){
            let requerd = -(nums[i]+nums[j]);
            if(map.has(requerd)){
                let k = map.get(requerd)
                if(k > j ){
                    let triplet = [nums[i], nums[j], nums[k]].sort().join(",");
                    if(!set.has(triplet)){
                        ans.push([nums[i], nums[j], nums[k]])
                    }
                    set.add(triplet);
                }
            }
        }
    }

    return ans;
};