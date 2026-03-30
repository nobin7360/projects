

function counter(){
    let count = 10;
    return function(user){
        count = count + 1;
        console.log('Print inner function',user,count)
    }
}
// const newFunction = counter();
// newFunction()
// newFunction()
// newFunction()


const rahimCOunter = counter();
rahimCOunter('rahim')
rahimCOunter('rahim')
rahimCOunter('rahim')

console.log('---------------------')
const karimcounter = counter()
karimcounter('karim')
rahimCOunter('rahim')

function nobin(){
    console.log('good morning');

    return function(){
        console.log('how are you?')

        return function(){
            console.log("good morning too, you")
        }
    }
}

const Nobin=nobin()
const nobin1=Nobin()
nobin1()