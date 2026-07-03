const loadData = async () => {
    console.log('One');
    console.log('Two');
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => response.json())
            .then(data => console.log(data))
    }
    catch (error) {
        console.log('error happened');
    }
console.log('Four');
console.log('Five');
}

loadData()