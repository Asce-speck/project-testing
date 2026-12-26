const{add, subtract, multiply, divide, capitalize, reverseString, caesarCipher, analyzeArray} = require('./script.js')

test('test addition',()=>{
    expect(add(5, 6)).toBe(11)
})

test('test subtraction',()=>{
    expect(subtract(5, 6)).toBe(-1)
})
 
test('test multiplication',()=>{
    expect(multiply(5, 6)).toBe(30)
})

test('test division',()=>{
    expect(divide(6, 3)).toBe(2)
})

test('test capitalize',()=>{
    expect(capitalize('hello')).toBe('H')
})

test('test reverseString',()=>{
    expect(reverseString('hello')).toBe('olleh')
})

test('test caesarCipher',()=>{
    expect(caesarCipher('ABC', 3)).toBe('DEF')
})

test('test caesarCipher with number less than 1',()=>{
    expect(caesarCipher('ABC', 0)).toBe('ABC')
})


test('test analyzeArray',()=>{
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({average: 4, min: 1, max: 8, length: 6})
})