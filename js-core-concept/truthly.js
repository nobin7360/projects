let data;
data=0
data=5
data=''         //empty string is false
data='  '       //has a whitespace so true
data='0'        //here 0 is a string
data= false
data=null
data=true
data={}
data=[]
data=true
console.log('value of data is ',data)
if(data){
    console.log('value of data is true')
}else{
    console.log('value of data is falsey')
}

//if i need to capture the falsy value to inside if block
if(!data){
    console.log('the given data is', data)
    console.log('the outut is falsy')
}

//capture all positive  value
//double not !!
if(!!data){
    console.log('double not worked')
}