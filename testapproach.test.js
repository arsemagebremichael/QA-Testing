const {isValidAge,check_password} = require('./testapproach')

describe('valid testing',()=>{
test('valid boundary', ()=>{
    expect(isValidAge(17)).toBe(false)
});
test('valid boundary', ()=>{
    expect(isValidAge(18)).toBe(true)
});
test('valid boundary', ()=>{
    expect(isValidAge(19)).toBe(true)
});
test('valid boundary', ()=>{
    expect(isValidAge(59)).toBe(true)
});
test('valid boundary', ()=>{
    expect(isValidAge(60)).toBe(true)
});
test('valid boundary', ()=>{
    expect(isValidAge(61)).toBe(false)
});
})

describe('correct password',() =>{
    test('expect to be short length',() =>{
        expect(check_password('passwo')).toBe(false)
    })
     test('expect to be long length',() =>{
        expect(check_password('password1678wehtuu')).toBe(false)
    })
     test('expect to be alphanumeric',() =>{
        expect(check_password('password1678')).toBe(true)
    })
     test('expect to have numeric',() =>{
        expect(check_password('password1678')).toBe(true)
    })
     test('expect to have letters',() =>{
        expect(check_password('password1678')).toBe(true)
    })
     test('invalid password',() =>{
        expect(check_password('password1678#')).toBe(true)
    })
})