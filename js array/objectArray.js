const numbers=[1,22,43,54,4]
const player=[{},{},{}]
const employee=[
    {name:'Asik',designation:'Developer',salary:25000},
    {name:'lasik',designation:'cooker',salary:25000},
    {name:'samik',designation:'bekar',salary:25000},
]

// console.log(employee[2].designation)

for(let x of employee){
    console.log(x.name,x.designation)
}