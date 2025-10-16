const getallen = [];
let i = 1;
while (i<=5) {
    var getal = parseInt(prompt(`Geef hier getal ${i} in`))
    getallen.push(getal)
    i++
}

for (let getal of getallen){
    if(getal > 10)
    {
        console.log(getal)
    }
}