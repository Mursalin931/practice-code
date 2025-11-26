const mydiv = document.getElementById("mydiv")
let person = ["Mehedi","Ahsan","Arif", "Hasan"]

person.forEach(function(item){
    mydiv.innerHTML += `<p>${item}</p>`
   
})

function create_card (company_name, name, designation,phone, address){
    const new_div = document.createElement("div")
    new_div.className = "card"
    new_div.innerHTML = `
            <h1>${company_name}</h1>
            <h2>${name}</h2>
            <h4>${designation}</h4>
            <h3>${phone}</h3>
            <p>${address}</p>
    `
mydiv.appendChild(new_div)
return mydiv
}

create_card("Amber IT", "Md.Mehedi Hashan","Network Engineer","01759573755","Bonarpar_PoP, Bonarpara,Saghata, Gaibandha")

//  const newDiv = document.createElement("div")
//  newDiv.innerText ="Hello this is Child Content "
//  newDiv.className = "child_div"
//  newDiv.id = "my_div_child"
//  mydiv.appendChild(newDiv)


//  const input_field = document.createElement("input")
//  input_field.id = "Input_Name"
//  input_field.placeholder = "Enter Your Name"
//  newDiv.appendChild(input_field)


//  console.log(mydiv)




 //-----------------creating element with template literal------------------------------

  const another_div = document.createElement("div")
  another_div.className = "form_container"
  another_div.innerHTML = `
                <h3> Hello this is another div </h3>
  
  `
 



/*------------------Map() introduce-----------------------*/

const users = [
{
    Name : "Mehedi",
    age : 23
},
{
    Name : "Tanzila",
    age: 20
}, 
{
    Name : "Ayraa Moni",
    age : 2
}

]

function family(users){
    const Child_parents = {}
    const child = {}

 users.filter(item => {
        if (item.age > 10){
            Child_parents[item.Name] = item.age
        }
        else
        {
            child[item.Name] = item.age
        }
    })

return {Child_parents, child}
}

console.log(family(users))
  