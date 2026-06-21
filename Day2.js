// 1. Sum of Array Elements
// Input: [10, 20, 30, 40]
// Output: 100
let arr = [10, 20, 30, 40]
let sum = 0
for(let i=0;i<arr.length;i++){
    sum += arr[i]
}
console.log(sum)

// 2. Find Smallest Number in Array
// Input: [45, 12, 78, 3, 25]
// Output: 3
let arr1 = [45, 12, 78, 3, 25]
let smallest = arr[0]
for(let i=0;i<=arr1.length;i++){
    if(smallest >= arr1[i]){
        smallest = arr1[i]
    }
}
console.log(smallest)

// 3. Count Even Numbers in Array
// Input: [1,2,3,4,5,6,7,8]
// Output: 4
let arr2 = [1,2,3,4,5,6,7,8]
let Even = 0
for(let i=0;i<arr2.length;i++){
    if(arr2[i]%2!==0){
        Even++
    }
}
console.log(Even)

// 4. Convert First Letter to Uppercase
// Input: "hello world"
// Output: "Hello World"
let str = "hello world";
let result = "";

for(let i = 0; i < str.length; i++){
    if(i === 0 || str[i - 1] === " "){
        result += str[i].toUpperCase();
    } else {
        result += str[i];
    }
}

console.log(result);

// 2..
let str = "hello world";
let words = str.split(" ");
let result = "";

for(let i = 0; i < words.length; i++){
    result += words[i][0].toUpperCase() + words[i].slice(1) + " ";
}

console.log(result.trim());

// 5. Find Duplicate Elements
// Input: [1,2,3,2,4,5,1]
// Output: [1,2]
let arr3 = [1,2,3,2,4,5,1];
let duplicate = [];

for(let i = 0; i < arr3.length; i++){
    for(let j = i + 1; j < arr3.length; j++){
        if(arr3[i] === arr3[j]){
            
            let alreadyExists = false;

            for(let k = 0; k < duplicate.length; k++){
                if(duplicate[k] === arr3[i]){
                    alreadyExists = true;
                    break;
                }
            }

            if(!alreadyExists){
                duplicate[duplicate.length] = arr3[i];
            }
        }
    }
}

console.log(duplicate);
// 6. Check Array is Sorted or Not
// Input: [1,2,3,4,5]
// Output: true
let arr4 = [1,2,3,4,5];
let isConsecutive = true;
for(let i = 0; i < arr4.length - 1; i++){
    if(arr4[i] + 1 !== arr4[i + 1]){
        isConsecutive = false;
        break;
    }
}
console.log(isConsecutive);

// 7. Find Longest Word in String
// Input: "I love javascript programming"
// Output: "programming"
let str = "I love javascript programming";
let words = str.split(" ");
let longestWord = "";
for(let i = 0; i < words.length; i++){
    if(words[i].length > longestWord.length){
        longestWord = words[i];
    }
}
console.log(longestWord);

// 8. Count Occurrence of a Character
// Input: "javascript", "a"
// Output: 2
let str1 = "javascript";
let char = "a";
let count = 0;
for(let i = 0; i < str1.length; i++){
    if(str1[i] === char){
        count++;
    }
}
console.log(count);

// 9. Merge Two Arrays
// Input:
// [1,2,3]
// [4,5,6]
// Output:
// [1,2,3,4,5,6]
let arr5 = [1, 2, 3];
let arr6 = [4, 5, 6];
let merged = [];
for(let i = 0; i < arr5.length; i++){
    merged[merged.length] = arr5[i];
}
for(let i = 0; i < arr6.length; i++){
    merged[merged.length] = arr6[i];
}
console.log(merged);

// 10. Find Maximum Consecutive Count of Same Number
// Input: [1,1,1,2,2,3,3,3,3,4]
// Output: 4
let arr7 = [1,1,1,2,2,3,3,3,3,4];
let count1 = 1;
let maxCount = 1;
let maxNumber = arr7[0];
for(let i = 1; i < arr7.length; i++){
    if(arr7[i] === arr7[i - 1]){
        count1++;
    } else {
        count1 = 1;
    }
    if(count1 > maxCount){
        maxCount = count1;
        maxNumber = arr[i];
    }
}
console.log("Number:", maxNumber);
console.log("Count:", maxCount);