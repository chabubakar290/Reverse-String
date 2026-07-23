function reverseString(str){

    if(str.length <= 1){
        return str;
    }

    let remainingString = str.slice(1);

    let reverseRemaining = reverseString(remainingString);

    let result = reverseRemaining + str[0];

    return result;

}

let original = "hello World";

console.log(reverseString(original));