// problem--- 01
function calculateStrikeRate(score,run){
    return Math.round((score/run)*100, 2)
}
console.log(calculateStrikeRate(50,30))

// Problem --02

function CountPairs(str){

    let count = 0
    for(let i = 0; i < str.length; i++){
        if (str[i]== Number(str[i])){
            if(str[i]%2 == 0){
                count++
            }
        }
    }
    return count
}

console.log(CountPairs("a1b2c3d4e5f6"))
console.log(CountPairs("x1y2z3"))
console.log(CountPairs("a2b2c2d2"))

// problem --03

function reverseString(str){

    result = '' // o+l+l+e+h

    for(let i = 0; i < str.length; i++){
        result = str[i] + result
    }
    return result
}

console.log(reverseString('hello'))
console.log(reverseString('racecar'))

// problem -- 04

function isPalindrome (str){
      reverse_str = '' 
    for(let i = 0; i < str.length; i++){
        reverse_str = str[i] + reverse_str
    }
    return reverse_str == str
}

console.log(isPalindrome("racecar"))
console.log(isPalindrome("hello"))
console.log(isPalindrome("rotator"))

// problem -- 05

function mergeArrays(arr1, arr2){
    for(let i = 0; i < arr2.length; i++){
        if(!arr1.includes(arr2[i])){
            arr1.push(arr2[i])
        }
    }
    return arr1.sort((a,b)=> a-b)
}

console.log(mergeArrays([1, 3, 5, 7, 9], [2, 4, 6, 8, 10]))
console.log(mergeArrays([2, 4, 6, 8, 10], [1, 3, 5, 7, 9]))

// problem -- 06

function findShortestWord(str){
    let arr = str.split(" ")
    let shortest = arr[0]

    for(let i = 0; i < arr.length; i++){
        if(arr[i].length < shortest.length){
            shortest = arr[i]
        }
    }
    return `The Shorted word is : ${shortest}\nAnd Length is : ${shortest.length}`
}
console.log(findShortestWord("The quick brown fox jumps over the lazy dog"))


// 
