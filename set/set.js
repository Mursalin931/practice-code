let numbers = [1,2,4,5,3,2,12,3,4,2,2,2,3,4,5,7,7,8,0]

function get_uniqe_Value(num){
    const unique_value = new Set()
    let result = []

    for(let x of num){
        unique_value.add(x)
    }

    return result

}

console.log(get_uniqe_Value(numbers))

