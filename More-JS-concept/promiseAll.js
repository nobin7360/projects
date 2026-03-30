const getData1=new Promise((resolve, reject) => {
    const num = Math.random()*10;
    console.log('Generated Number 1: ',num);
    if(num > 5){
        resolve({num1:num});
    }else{
        reject({err: 'Data  is not valid.'})
    }
});
const getData2=new Promise((resolve, reject) => {
    const num = Math.random()*10;
    console.log('Generated Number 2: ',num);
    if(num > 5){
        resolve({num2:num});
    }else{
        reject({err: 'Data  is not valid.'})
    }
});
const getData3=new Promise((resolve, reject) => {
    const num = Math.random()*10;
    console.log('Generated Number 3: ',num);
    if(num > 5){
        resolve({num3:num});
    }else{
        reject({err: 'Data  is not valid.'})
    }
});

Promise.all([getData1,getData2,getData3])
.then(res=>console.log(res))
.catch(err=>console.log(err))