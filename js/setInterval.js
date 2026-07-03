console.log(1)
console.log(2)

let count = 0; 

const intervalID1 = setInterval(() => {
    console.log(count++)
    if(count > 10){
        clearInterval(intervalID1)
    }
}, 1000);


console.log(3)
console.log(4)
