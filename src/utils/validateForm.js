let numbers = "0123456789";
let capitalLetters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

export function haveNumbers(text) {
 
    for (let i = 0; i < text.length; i++) {
        if (numbers.indexOf(text.charAt(i),0)!==-1) {
            return 1;
        }
    }

    return 0;
}

export function haveCapitalLetter(text) {
    for (let i = 0; i < text.length; i++) {
        if (capitalLetters.indexOf(text.charAt(i),0)!==-1) {
            return 1;
        }
    }
    return 0;
}