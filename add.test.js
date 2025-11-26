const add = require('./add')
test("adding two positive numbers to give a result", ()=>{
    

const a =2;
const b =3;

const result = add(a,b);

expect(result).toBe(5);
})
test('should throw an error when both numbers are negative', () => {
        expect(() => add(-5, -10)).toThrow("cannot add negative numbers");
    });

