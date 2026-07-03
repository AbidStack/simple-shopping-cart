// console.log('es6 file added');

const getData = new Promise((resolve, reject) => {
    const genNumber = Math.round(Math.random() * 100)

    // console.log(genNumber)

    if (genNumber > 50) {
        resolve(genNumber)
    }
    else {
        reject('Data is not available...')
    }
}
)

getData
    .then(response => console.log(response))
    .catch(error => console.log(error))