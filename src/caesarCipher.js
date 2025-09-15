const caesarCipher = (string, shiftNumber) => {
    return [...string].map(letter=> {
        const code = letter.charCodeAt(0);

        //lower case letter
        if(code >= 97 && code <=122){
            return String.fromCharCode(((code - 97 + shiftNumber)%26)+97);
        }

        //uppercase letter
        if(code >= 65 && code <= 90){
            return  String.fromCharCode(((code - 65 + shiftNumber)%26)+65);
        }
        
        return letter;
    }).join('');
}

export default caesarCipher;