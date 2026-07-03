console.log('start')

const timeoutID1 = setTimeout(() => {
    console.log('1')
}, 1000);

const timeoutID2 = setTimeout(() => {
    console.log('2')
}, 2000);

const timeoutID3 = setTimeout(() => {
    console.log('3')
}, 3000);

console.log('end')


console.log('timeoutID1', timeoutID1)
console.log('timeoutID2', timeoutID2)
console.log('timeoutID3', timeoutID3)



