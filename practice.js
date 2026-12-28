//Question: Reverse a string WITHOUT using reverse().
const string = "hello"
let reversed = '';
for(let i=string.length-1; i>=0; i--){
reversed += string[i]

}
console.log(reversed)

// Check if a string is a palindrome (ignore case and spaces).
function isPalindrome(str){
    let clean = '';
    for (let char of str){
        if(char != ' '){
            clean += char.toLowerCase();
        }
    }
    let reversed = clean.split("").reverse().join("");
    return clean === reversed;
}
console.log(isPalindrome("Madam"));             
console.log(isPalindrome("Never Odd Or Even"));  
console.log(isPalindrome("Hello"));  

function palindrome(str){
let i=0;
    let j=str.length-1;
    while(i<j){
            while(i<j && !/[a-z0-9]/i.test(str[i])){
            i++;
        }
         while(i<j && !/[a-z0-9]/i.test(str[j])){
             j--;
         }
     if (str[i].toLowerCase() !== str[j].toLowerCase()) {
            return false;
        }
i++;
        j--;
    }
    
    
    return true;
}
console.log(palindrome("A man, a plan, a canal: Panama"))
//palindrome without using reverse
function isPalindrome(str){
let i=0;
  let j=str.length-1;
  while(i<j){
    if(str[i] != str[j]){
      return false;
    }
   
    i++;
    j--;
  }
  return true;
}
console.log(isPalindrome("madam")) // true
console.log(isPalindrome("hello")) // false
console.log(isPalindrome("level")) // true())
//count the vowels in string
function countVowels(str){
    const vowels = ['a','e','i','o','u'];
    let count = 0;
    for(let char of str.toLowerCase()){
        if(vowels.includes(char)){
            count++;
        }
    }
    return count;
}
console.log(countVowels("javascript"))

//Find the largest and smallest number in an array without Math.max/min
function findSmallAndLarge(arr){
let largest = arr[0];
let smallest = arr[0];
for(let i=0;i<arr.length; i++){
    if(arr[i]>largest){
        largest = arr[i];
    }
    if(arr[i]<smallest){
        smallest = arr[i];
    }
}

return [smallest, largest];

}
console.log(findSmallAndLarge([9,45,3,48,1,47]))

//Logical: FizzBuzz (1–100: Fizz for 3, Buzz for 5, FizzBuzz for both).
function printFizzBuzz() {

    for (let i = 1; i <= 100; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}

printFizzBuzz();

// Logical: Remove duplicates from an array (3 ways: Set, filter+indexOf, reduce).
function removeDuplicate(arr){
let uniquearr = [...new Set(arr)]
console.log(uniquearr)
const result = arr.filter((item, index)=>{
    return arr.indexOf(item) === index;
})
console.log(result)
arr.reduce((result, current)=>{
if(!result.includes(current)){
    result.push(current)
}
return result;
},[])
console.log(result)
}
removeDuplicate([1, 2, 3, 2, 4, 5, 1, 3, 6, 5]);

//Find the first non-repeating character in a string.
function firstUniqueCharacter(str){
    let freq = {};
    for(let char of str){
        freq[char] = freq[char] ? freq[char] + 1 : 1;
    }
    // return freq;
    for(let char of str){
        if(freq[char] === 1){
            return char
        }
       
    }
    return null;
}
console.log(firstUniqueCharacter("swiss"))

function twoSum(nums, target) {
  // Your code here
  for(let i=0; i<nums.length; i++){
    for(let j=i+1; j<nums.length;j++){
      if(nums[i]+nums[j] === target){
        return [i,j]
      }
    }
  }
  return [];
}
//Target = 9
// I have 2 → I need 7
// Target = 9
// I have 7 → I need 2
function twoSum(nums, target) {
  // Your code here
const map = new Map();
  for(let i=0; i<nums.length;i++){
    const complement = target -nums[i]
    if(map.has(complement)){
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

// Test cases
console.log(twoSum([2,7,11,15], 9)); // [0,1]
console.log(twoSum([3,2,4], 6)); // [1,2]
console.log(twoSum([3,3], 6)); // [0,1]

//find the largest number in an array
function largestNumber(arr){
  let max = arr[0];
  for(let i=0; i<arr.length-1;i++){
    if(arr[i]> max){
      max = arr[i];
    }
  }
  return max;
}
console.log(largestNumber([3,64,89,1,-23]))
//valid anagram
function isAnagram(s, t) {
    // If lengths are different, they cannot be anagrams
    if (s.length !== t.length) return false;

    const charCount = {};

    // Count characters in the first string
    for (let char of s) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // Decrement counts using the second string
    for (let char of t) {
        // If the character doesn't exist or its count drops below 0
        if (!charCount[char]) {
            return false;
        }
        charCount[char]--;
    }

    return true;
}

// Test cases
console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car"));         // false
//Find duplicate elements in an array
function findDuplicates(arr){
const seen =  new Set();
  const duplicate = new Set();
  for(let item of arr){
    if(seen.has(item)){
      duplicate.add(item)
    }
    else{
      seen.add(item);
    }
  }
  return [...duplicate];
}
console.log(findDuplicates([1, 2, 3, 2, 4, 1, 5]))
//Return true if it contains duplicate
function containsDuplicate(nums){
  const seen = new Set();
    for(let num of nums){
      if(seen.has(num)){
        return true;
      }
      else{
        seen.add(num);
      }
    }
    return false;
  }

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false
//Best time to buy and sell stocks
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minValue = prices[0];
    let sellPrice = 0;
    for(let i=1;i<prices.length;i++){
if(prices[i] < minValue ){
    minValue = prices[i];
}
else{
    profit = prices[i] - minValue;
    if(profit > sellPrice){
        sellPrice = profit;
    }
}
      
    }
return sellPrice;
};
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let maximum = Number.NEGATIVE_INFINITY;
    let sum = 0;
    for(let i = 0; i<nums.length;i++){
            sum += nums[i]
        maximum = Math.max(maximum, sum)
        if(sum<0){
            sum = 0
        }
    }
    return maximum;
};
function moveZeros(arr){
  let sortedArr = [];
  let zeros = [];
  for(let i = 0; i< arr.length; i++){
    if(arr[i] != 0){
    sortedArr.push(arr[i]);
  }
    else zeros.push(arr[i]);
  
}
  let final = [...sortedArr, ...zeros]
  return final;
}
console.log(moveZeros([0,1,0,3,12]));

var isPalindrome = function(s) {
let num = s.toString();
let reversed = num.split('').reverse().join('');
  let palindrome = num == reversed;
  return palindrome;
  };
console.log(isPalindrome(121));

var isPalindrome = function(s) {
    let cleaned = s.toLowerCase().replace(/[^a-z0-9]/g,'');
  let isPalindrome = cleaned = cleaned.split("").reverse().join('');
  return isPalindrome;
};
console.log(isPalindrome("A man, a plan, a canal: Panama"));
/**
 * @param {string} s
 * @return {boolean}
 */
var validPalindrome = function(s) {
    let left = 0;
    let right = s.length -1;
    while(left<right){
        if(s[left] != s[right]){
let skipLeft = s.slice(0,left) + s.slice(left+1);
let skipRight = s.slice(0,right) + s.slice(right+1)
return isPalindrome(skipLeft) || isPalindrome(skipRight);
        }
        left ++;
        right --;
    }
    return true;
};
function isPalindrome(str){
    return str == str.split('').reverse().join('');
}
console.log(validPalindrome("aba"));

function oddEven(input){
const {even, odd} = input.reduce(
    (acc,num)=>{
        if(num%2===0){
            acc.even.push(num)
        }
        else {
            acc.odd.push(num)
        }
   return acc;
    }     
   ,{even:[], odd:[]}
) 
    return `Even:[${even.join(",")}]\nodd:[${odd.join(",")}]`;
    
}
console.log(oddEven([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]))

function missingNumber(nums) {
  const n = nums.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((acc, num) => acc + num, 0);
  return expectedSum - actualSum;
}

console.log(missingNumber([1, 2, 4, 5, 6])); // 3 (expected 21 - actual 18)
console.log(missingNumber([1, 2, 3, 5]));    // 4 (expected 15 - actual 11)

function  nonRepeatingIndex(str) {
    let freq = {};
    for(let char of str){
        freq[char] = freq[char] ? freq[char] + 1 : 1;
    }
    for(let i=0;i<str.length;i++){
        if(freq[str[i]] === 1){
            return i;
        }
    }
    return -1;
}
console.log(nonRepeatingIndex("swiss"))

var groupAnagrams = function(strs) {
    const map = new Map();

    for (let str of strs) {
        const key = str.split('').sort().join('');

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(str);

    }

function removeDuplicate(items){
  const map = new Map();
  for(const item of items){
    if(!map.has(item.id)){
      map.set(item.id, item)
    }
  }
  return Array.from(map.values());
}
console.log(removeDuplicate([
  { id: 1, name: "Maha" },
  { id: 2, name: "Arun" },
  { id: 1, name: "Maha" },
  { id: 3, name: "Priya" },
  { id: 2, name: "Arun" }
]))
    return Array.from(map.values());
};
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
