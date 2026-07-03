const loadData = async () => {
    console.log('One');
    console.log('Two');
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
    console.log('Four');
    console.log('Five');
}

loadData()