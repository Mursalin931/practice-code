let number_list = [2,4,5,7,7,8,9,0,4]

function display(num_arr, callback){
    return callback(num_arr)
}
function addition(arr){
    let sum = 0
    for(let i = 0; i < arr.length; i++){
        sum += arr[i]
    }
    return sum
}
console.log(display(number_list, addition))

/*----------------------------------------------------------*/

function processName(name, callback){
    return callback(name)
}
console.log(processName("Mehedi", function(name){
    return name.toUpperCase()
}))


