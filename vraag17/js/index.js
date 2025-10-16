const namen = [];
let i = parseInt(prompt("Hoeveel namen wilt u ingeven"));
while (i > 0) {
    var naam = prompt(`Geef hier een naam in`)
    namen.push(naam)
    i--
}
let teller = 0
for (let naam of namen) {
    if (naam.length > 5) {
        teller++
    }
}
console.log(teller)
