const requestJSON= callback => {

    const request= new XMLHttpRequest()
request.addEventListener('readystatechange' , () => {

    const isRequestOK= request.readyState === 4 && request.status === 200
    const isRequestNotOk= request.readyState === 4


    if(isRequestOK){
        const resultRequest= JSON.parse(request.responseText)
        callback(null, resultRequest)
        return

    }

    if(isRequestNotOk){
        callback('Não foi possível obter os dados.', null)
    }



    
})
request.open('GET' , 'https://jsonplaceholder.typicode.com/todos' )
request.send()

}



requestJSON((error,data) => {

    if(error) {
        console.log(error)
        return
    }

    console.log(data)


}) 