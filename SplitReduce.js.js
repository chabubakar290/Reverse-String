function reverseString(str){

    
    let arr = str.split("");

   

    let reverse = arr.reduce(function(result, char){

       

        return char + result;

    }, "");

    
    return reverse;
}

let original = "hello World";

console.log(reverseString(original));