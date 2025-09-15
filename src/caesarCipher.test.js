import caesarCipher from "./caesarCipher";

test('simple shift', ()=>{
    expect(caesarCipher('abc', 2)).toBe('cde');
});
test('wrapping', ()=>{
    expect(caesarCipher('xyz', 3)).toBe('abc');
});
test('letter case preservation', ()=>{
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});
test('punctuation', ()=>{
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});
