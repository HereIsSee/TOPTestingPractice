import calculator from "./calculator";

test('add', ()=>{
    expect(calculator.add(1,1)).toBe(2);
});
test('subract', ()=>{
    expect(calculator.subtract(5,1)).toBe(4);
});
test('divide', ()=>{
    expect(calculator.divide(15,3)).toBe(5);
});
test('multiply', ()=>{
    expect(calculator.multiply(5,4)).toBe(20);
});