let random=Math.random()
console.log(random)
let a = prompt("Enter first number")
let c = prompt("operator")
let b= prompt("Enter sceond number")
let obj ={
    "+":"-",

    "*":"+",

    "-":"/",

    "/":"**",
}
if (random>0.1){
    console.log(`The result is ${a} ${b} ${c}`)
alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}
else{
    c=obj(c)
    alert(`The result is ${evil (`${a} ${c} ${b}`)}`)
}


    

