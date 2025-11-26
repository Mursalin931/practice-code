"use strict"

class Bank_Account {
    constructor(name, balance){
        this.name = name
        this.balance = balance
        console.log(`Your current Balance is : ${this.balance}`)
    }

    deposit(amount){
        this.balance += amount
        return`
            Your Balance ${amount} Tk is successfully Deposited.
            now update Balance is : ${this.balance} Tk`
    }

    withdraw(amount){
        if (this.balance < amount){
            return `
            Insuficient fund.
            Your current Balance is : ${this.balance} Tk`
        }else{
            this.balance -= amount
            return`
            Your Balance ${amount} Tk successfully withdraw.
            Now current Balance is : ${this.balance} Tk`
        }
    }
    get_Balance(){
        return`
            Your availabe Balance is ${this.balance} Tk`
    }
}


class savings_Account extends Bank_Account{
    constructor(name, balance,interest){
        super(name,balance)
        this.interest = interest
    }
    addInterest(){
        console.log(`
            Added your interest ${this.interest} %
            `)
        const interestRate = this.balance * (this.interest / 100)
        this.balance += interestRate

        return `
            included your Interest Balance : ${interestRate} Tk
            Now available Balance is : ${this.balance} Tk`
    }
}

const customer = new savings_Account("Mehedi Hashan", 50000, 5)
console.log(customer.deposit(3000))
console.log(customer.withdraw(2000))
console.log(customer.get_Balance())
console.log(customer.addInterest())