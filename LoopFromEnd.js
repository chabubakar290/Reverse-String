let original = "Hello World";

let reverse = "";

    for(let i=original.length-1; i>=0; i--){
        reverse = reverse + original[i];
    }
    if(original === reverse){
        console.log(true);
    }else{
        console.log(false);
    }
    console.log(reverse);