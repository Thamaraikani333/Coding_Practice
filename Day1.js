// 1.Reverse a string without using reverse().
// Input: "hello"
// Output: "olleh"

let str = "hello";
let reversedStr="";
for(let i=str.length-1;i>=0;i--){
    reversedStr+=str[i]
}
console.log(reversedStr)

// 2. Find Largest Number in Array
// // Input: [10, 50, 20, 80, 30]
// // Output: 80

let Number=[10, 50, 20, 80, 30]
let max = Number[0]
for(i=0;i<=Number.length;i++){
    if(max<=Number[i]){
        max=Number[i]
    }
}
console.log(max)

// 3. Count Vowels
// // Input: "javascript"
// // Output: 3

let str1 = "javascript"
let vowels = 0
for(let i=0;i<=str1.length;i++){
    if(str1[i]=='a'||str1[i]=='e'||str1[i]=='i'||str1[i]=='o'||str1[i]=='u'){
        vowels++
    }
}
console.log(vowels)

// 4. Remove Duplicates (Without Set)
// // Input: [1,2,2,3,4,4,5]
// // Output: [1,2,3,4,5]

let dublicatesArr = [1, 2, 2, 3, 4, 4, 5];
let filteredArr = [];

for (let i = 0; i < dublicatesArr.length; i++) {
    let found = false;

    for (let j = 0; j < filteredArr.length; j++) {
        if (dublicatesArr[i] == filteredArr[j]) {
            found = true;
            break;
        }
    }

    if (!found) {
        filteredArr[filteredArr.length] = dublicatesArr[i];
    }
}

console.log(filteredArr);

// 5.Find the second largest number in an array.
// Input: [10, 20, 50, 80, 30]
// Output: 50
let Number1 = [10, 20, 50, 80, 30];

let largest = Number1[0];
let secondLargest = Number1[0];
for (let i = 0; i < Number1.length; i++) {
    if (Number1[i] > largest) {
        secondLargest = largest;
        largest = Number1[i];
    } else if (Number1[i] > secondLargest && Number1[i] != largest) {
        secondLargest = Number1[i];
    }
}
console.log(secondLargest);

// 6. Check whether a string is a palindrome.
// Input: "madam"
// Output: true

let str2 = "madam"
let reversedStr1 = "";
for(let i=str2.length - 1;i>=0;i--){
    reversedStr1+=str2[i]
}
console.log(str2===reversedStr1)

// 7.Find the frequency of each element in an array.
// Input: ["apple","banana","apple","orange","apple"]
let fruits = ["apple","banana","apple","orange","apple"]
let frequency={}
for(let i=0;i<=fruits.length-1;i++){
    let fruit = fruits[i]
    if(frequency[fruit]){
        frequency[fruit]++
    }else{
        frequency[fruit]= 1
    }
}
console.log(frequency)

// 8.Move all zeros to the end of an array.
// Input: [1,0,2,0,3,4,0]
// Output: [1,2,3,4,0,0,0]
let arr = [1,0,2,0,3,4,0];
let filteredArr1 = [];
let count = 0;
for(let i = 0; i < arr.length; i++) {
    if(arr[i] !== 0) {
        filteredArr1[filteredArr1.length] = arr[i];
    } else {
        count++;
    }
}
for(let i = 0; i < count; i++) {
    filteredArr1[filteredArr1.length] = 0;
}
console.log(filteredArr1);

// 9.Find the missing number.
// Input: [1,2,3,5]
// Output: 4
let Number2 = [1, 2, 3, 5];
for (let i = 0; i < Number2.length - 1; i++) {
    if (Number2[i] + 1 !== Number2[i + 1]) {
        console.log(Number2[i] + 1);
        break;
    }
}

// 10.Find common elements between two arrays.
// arr1 = [1,2,3,4]
// arr2 = [3,4,5,6]
// Output: [3,4]
let arr1 = [1,2,3,4]
let arr2 = [3,4,5,6]
let common = []
for(let i=0;i<arr1.length;i++){
    for(let j=0;j<arr2.length;j++){
        if(arr1[i] == arr2[j]){
            common[common.length]=arr1[i]
        }
    }
}
console.log(common)