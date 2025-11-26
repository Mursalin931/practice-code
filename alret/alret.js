const confirm = document.getElementById("confirm")
const prompts = document.getElementById("prompt")


function showConfirmAlert(){
    if (window.confirm("Press button")){
      confirm.innerText = "You press ok button !"
    }
    else{
        window.alert("Good bye")
    }
}


function showPromptAlert(){

    txt = ""
   let person =  window.prompt("Please enter your Name : ", "Jhon Doe")

   if (person === null || person === ""){
    txt = "There are no input from user.."
   }
   else{
    txt = `Hello ${person} how was the day?`
   }

prompts.innerHTML = txt
}