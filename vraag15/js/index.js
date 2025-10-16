let array = [3,5,4,7,6,8]
let getallen = []

for(let getal of array) {
    function isEven(getal) {
        if (getal % 2 === 0) {
            getallen.push(getal)
            return true;
        } else {
            return false;
        }
    }
}
console.log(getallen)