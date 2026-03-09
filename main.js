// Sliding Windown
// we process a continuous segment of data
// Examples:
// 	•	3 consecutive numbers
// 	•	5 consecutive numbers
// 	•	substring of length k
// 	•	stream of events

const { NativeAnimationExtended } = require("framer-motion")

// Ex:
// [5,1,3,8,2]
// Window size = 2
// What is the maximum sum of any 2 consecutive numbers?
// Ans:
// Window 1 
// 5+1=6
// W2
// 1+3=4
// w3
// 3+8=11
// W4
// 8+2=10
// So the maximum sum of any 2 consecutive numbers is [3,8] = 11

// for large array this becomes extermelly slow that why we use sliding window technique to solve this problem in O(n) time complexity instead of O(n²).

// Sliding window says:
// Instead of recalculating everything, reuse the previous sum.

// from 
// 5+1
// 1+3
// 3+8
// 8+2
// to 
// Ex:
// [5,1,3,8,2]
// First window:
// 5 + 1 = 6
// Next
// 6 - 5 + 3 = 4
// Next 
// 4 - 1 + 8 = 11
// Next
// 11 - 3 + 2 = 10

// So the maximum sum of any 2 consecutive numbers is [3,8] = 11
// So we reuse the previous calculation.
// That makes the algorithm: O(n) instead of O(n²).

// Where Sliding Window Is Used

// This pattern appears in:

// • longest substring problems
// • maximum subarray problems
// • stream processing
// • network monitoring
// • fraud detection systems
// • time-series analytics

// Very common in real-world systems.

test 
// [2,5,1,8,2,9,1]. 
// sum of maximum 3 consecutive numbers
// Ans:
// 2+5+1=8
// 5+1+8=14
// 1+8+2=11
// 8+2+9=19
// 2+9+1=12

// Now using sliding window technique we can solve this problem in O(n) time complexity instead of O(n²).

// Ans:
// 2+5-1=8
// 8-2+8=14
// 14-5+2=11
// 11-1+9=19
// 19-8+1=12

// test:
// [4,2,7,1,8,3]
// Window size = 2
// What is the maximum sum of any 2 consecutive numbers?

// Ans:
// 4+2=6
// 6-4+7=9
// 9-2+1=8
// 8-7+8=9
// 9-1+3=11

// 8,3 = 11 is the maximum sum of any 2 consecutive numbers

