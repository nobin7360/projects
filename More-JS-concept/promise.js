const getData=new Promise((resolve, reject) => {
    const num = Math.random()*10;
    console.log('Generated Number: ',num);
    if(num > 5){
        resolve({num:num});
    }else{
        reject({err: 'Data  is not valid.'})
    }
});
getData
.then(data=>console.log('Promise resolve',data))
.catch(error=>console.log(error))