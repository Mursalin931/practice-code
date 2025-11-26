
function createAccount(initial_balance) {
    let myBalance = initial_balance
    return{
        deposit(diposit_balance)
        {
            myBalance += diposit_balance

            return `Your Deposit Balance is : ${diposit_balance} Balance updated : ${myBalance}`
        },
       withdraw(withdraw_balance)
       {
            if (myBalance > withdraw_balance){
                myBalance -= withdraw_balance
                return `Your withdraw Balance is : ${withdraw_balance} now current Balance is: ${myBalance}`
            }
            else{
                return "Insuficient Balance"
            }

        },

         getBalance()
         {
            return `Now Available Balanec is ${myBalance}`
        }

    }

}


const myAcc = createAccount(1000);
console.log(myAcc.deposit(200)) // 1200
console.log(myAcc.withdraw(500) )// 700
console.log(myAcc.getBalance())  // 700


//------------------------------------------------------------------


function createCounter(initial_value){
    counting_value = 0
    return{
        increment(){
            counting_value += initial_value
            return `Increament Value is : ${counting_value}`
        },
        decrement(){
            counting_value -= initial_value
            return `Decrement Value is : ${counting_value}`
        },
        reset(){

            return `Counting value Reset : ${counting_value = 0}`
        }, 
        getValue(){
            return `Now value is available : ${counting_value}`
        }
    }

}

const c = createCounter(5);
console.log(c.increment())// 5
console.log(c.increment());  // 10
console.log(c.decrement());  // 5
console.log(c.getValue());   // 5
console.log(c.reset());
console.log(c.getValue());   // 0
