let saveEL = document.getElementById("save-el")
let countEL = document.getElementById("count-el")
//camelcase is used for js 
 
let count = 0
function increment()
{
    count += 1
    countEL.textContent= count

}

function save()
{
    let countstr = count + "-"
    saveEL.textContent += countstr
     countEL.textContent += 0
    count = 0
}


/*let welcomeEL = document.getElementById("welcome-el")
let name = "Jassim"
let greeting = "Welcome back, "
welcomeEL.innerText = greeting + name*/
