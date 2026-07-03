const getData1 = new Promise((resolve, reject) => {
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


const getData2 = new Promise((resolve, reject) => {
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


const getData3 = new Promise((resolve, reject) => {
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


Promise.all([getData1, getData2, getData3])
    .then(res => console.log(res))
    .catch(err => console.log(err))