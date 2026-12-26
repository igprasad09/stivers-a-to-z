/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    nums.sort((a, b)=> a - b);
    let temp = [];
    let set = new Set();
    for(let i=0; i<nums.length-2; i++){
        let L = i+1;
        let R = nums.length-1;
        while(L < R){
            let addition = nums[i]+nums[L]+nums[R];
            if(addition == 0){
               let arr = [nums[i], nums[L], nums[R]].sort().join(",");
               if(!set.has(arr)){
                   temp.push([nums[i], nums[L], nums[R]]);
               }
               set.add(arr);
               L++;
               R--;
            }else if(addition < 0){
                L++;
            }else{
                R--;
            }
        }
    }

    return temp
};