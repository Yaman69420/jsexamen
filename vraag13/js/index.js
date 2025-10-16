let elementen = [6,9,34,5,75];
let som = 0;
let teller = 0;
for (element of elementen){
    som = som + elementen[teller];
    teller = teller + 1;
}
alert(`De totale som van ${teller} getalen is ${som}`);