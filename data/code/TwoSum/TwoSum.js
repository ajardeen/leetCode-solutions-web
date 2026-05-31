/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
export const twoSum = function (nums, target) {
    //  array variable to store result
    let result = [];
    // loop the nums to get each number from array
    for (let a = 0; a < nums.length; a++) {
        const currValue = nums[a];
        // second loop for target sum and verifying the current value with next value 
        for (let b = a + 1; b < nums.length; b++) {
            let nextValue = nums[b];
            if ((currValue + nextValue) == target) {
                result = [a, b];
                break;
            }
        }
    }

    console.log("result", result)
    return result;

};
