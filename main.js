// يطبع في console ("Button clicked!")
let btn1= document.getElementById("btn1");

btn1.addEventListener("click",function(){
    console.log("Button clicked!")
})

// setTimeout علشان بعد ثانيتين يظهر Alert فيه كلمة:"Welcome"

setTimeout(function(){
    alert("Welcome")
},2000)

// اكتب كود يخلي كل 1 ثانية يطبع في الـ console كلمة:"Hello"

setInterval(function(){
    console.log("Hello")
},1000)

//  كود يغير لون الخلفيه لما بدوس علي زرار

let btn2 = document.getElementById("btn2")

btn2.addEventListener("click",function(){
    document.body.style.background = "linear-gradient(to right, #ff7e5f, #feb47b)"
})