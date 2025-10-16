let score = parseInt(prompt("Geef hier een score op 20 in aub"))
if (score < 10){
    console.log("Onvoldoende")
}
else if (score >= 10 && score <= 13){
    console.log("Voldoende")
}
else if (score >= 14 && score <= 17){
    console.log("Goed")
}
else if (score >= 18 && score <= 20) {
    console.log("Uitstekend")
}

else {
    console.log("Gelief aub een score op 20 in te geven")
}