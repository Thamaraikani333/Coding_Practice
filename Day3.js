// 1. Find the Sum of Odd Numbers
// Input: [1,2,3,4,5,6,7]
// Output: 16
let arr1 = [1,2,3,4,5,6,7]
let sum = 0
for(let i=0;i<arr1.length;i++){
    if(arr1[i]%2!==0){
        sum += arr1[i]
    }
}
console.log(sum)

// 2. Count Words in a String
// Input: "I am learning JavaScript"
// Output: 4
let str2 = "I am learning JavaScript"
let newstr = str2.split(" ")
let count = 0
for(let i=0;i<newstr.length;i++){
    count++
}
console.log(count)
// 3. Find the Largest Word in a Sentence
// Input: "Frontend developers build user interfaces"
// Output: "interfaces"
let str3 = "Frontend developers build user interfaces";
let largestword = "";
let newstr3 = str3.split(" ");
for (let i = 0; i < newstr3.length; i++) {
    if (newstr3[i].length > largestword.length) {
        largestword = newstr3[i];
    }
}
console.log(largestword);

// 4. Check if Two Strings are Anagrams
// Input:
// "listen"
// "silent"
// Output: true
let str1 = "listen";
let str2 = "silent";

if (str1.length !== str2.length) {
    console.log(false);
} else {
    let isAnagram = true;

    for (let i = 0; i < str1.length; i++) {
        let count1 = 0;
        let count2 = 0;

        for (let j = 0; j < str1.length; j++) {
            if (str1[i] === str1[j]) count1++;
            if (str1[i] === str2[j]) count2++;
        }

        if (count1 !== count2) {
            isAnagram = false;
            break;
        }
    }

    console.log(isAnagram);
}

// 2....
let str1 = "listen";
let str2 = "silent";

let result =
    str1.split("").sort().join("") ===
    str2.split("").sort().join("");

console.log(result);

// 5. Reverse an Array Without Using reverse()
// Input: [1,2,3,4,5]
// Output: [5,4,3,2,1]
let arr5 = [1,2,3,4,5]
let reversed =[]
for(let i=arr5.length-1;i>=0;i--){
    reversed[reversed.length]=arr5[i]
}
console.log(reversed)

// 6. Find All Prime Numbers from 1 to N
// Input: 20
// Output: 2,3,5,7,11,13,17,19
let n = 20;
for (let i = 2; i <= n; i++) {
    let isPrime = true;
    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        console.log(i);
    }
}

// 7. Find the Intersection of Two Arrays
// Input:
// [1,2,3,4,5]
// [4,5,6,7]
// Output:
// [4,5]
let arr7 =[1,2,3,4,5]
let Arr7=[4,5,6,7]
let same = []
for(let i=0;i<arr7.length;i++){
    for(let j=0;j<Arr7.length;j++){
        if(arr7[i]==Arr7[j]){
            same[same.length]=arr7[i]
        }
    }
}
console.log(same)

// 8. Find the First Non-Repeated Character
// Input: "javascript"
// Output: "j"
let str = "javascript";
for (let i = 0; i < str.length; i++) {
    let count = 0;
    for (let j = 0; j < str.length; j++) {
        if (str[i] === str[j]) {
            count++;
        }
    }
    if (count === 1) {
        console.log(str[i]);
        break;
    }
}

// 9. Rotate Array by One Position
// Input: [1,2,3,4,5]
// Output: [5,1,2,3,4]
let arr = [1, 2, 3, 4, 5];
let last = arr[arr.length - 1];
for (let i = arr.length - 1; i > 0; i--) {
    arr[i] = arr[i - 1];
}
arr[0] = last;
console.log(arr);

// 10. Group Elements by Frequency
// Input:
// [1,1,2,2,2,3,4,4]
// Output:
// {
//   1: 2,
//   2: 3,
//   3: 1,
//   4: 2
// }
let arr10 = [1,1,2,2,2,3,4,4]
let frequency={}
for(let i=0;i<arr10.length;i++){
    let num = arr10[i]
    if(frequency[num]){
        frequency[num]++
    }else{
        frequency[num] = 1
    }
}
console.log(frequency)


let users = [
    {name:"Alice",age:17},
    {name:"Bob",age:16},
    {name:"john",age:18},
]

let filter = users.map((e)=>e.age>=18)
if(users.map((e)=>e.age>=18)){
    console.log(e.name)
}
