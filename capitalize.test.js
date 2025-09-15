import Capitalize from "./capitalize.js"

test('captalize', ()=>{
    expect(Capitalize('something')).toMatch(/^[A-Z]/);
});