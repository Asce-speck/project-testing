function add(a,b){
    return a + b
}
function subtract(a,b){
    return a - b
}

function multiply(a,b){
    return a * b
}

function divide (a,b){
    return a / b
}
function capitalize(a){
    return a[0].toUpperCase()
}

function reverseString(a){
    return a.split('').reverse().join('')
}
function caesarCipher(string,number){
  const splittedString = string.split('')
  const EncryptedCharacters = [];
  splittedString.forEach(element => {
const unicode = element.charCodeAt(0)
if (number >= 1){
    let position = unicode-65
    let shiftedPosition = (position + number) % 26
    let obtainCharacter = String.fromCharCode(shiftedPosition + 65)
    EncryptedCharacters.push(obtainCharacter)
}else{
 const retain = String.fromCharCode(unicode)
 EncryptedCharacters.push(retain)
}
  });
 return EncryptedCharacters.join('')

}

function analyzeArray(object) {
    const accumulated = object.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);

    const averageValue = accumulated / object.length;
    const lengthValue = object.length;
    const minValue = Math.min(...object);
    const maxValue = Math.max(...object);

    return {
        average: averageValue,
        min: minValue,
        max: maxValue,
        length: lengthValue
    };
}

const result = analyzeArray([1, 8, 3, 4, 2, 6]);

module.exports = {
    add,
    subtract,
    multiply,
    divide,
    capitalize,
    reverseString,
    caesarCipher,
    analyzeArray
};



