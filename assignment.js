const marks = {
   Name: 'George',
   Marks: '84'
}

switch (Marks){
    case '>90': {
        console.log("You got an A")
        break;
    }
    case '>80': {
        console.log("You got a B")
        break;
    }
    case '>70': {
        console.log("You got a C")
        break;
    }
    default: {
        console.log("You got an F")
    }

}
let i = 5
for(let i = 1)

//first attempt
let n= 20;
for(let i=1; i<=n; i++){ //row
    let lineToBePrinted = "";
    for(let j=1; j<=n; j++){ //column
        if(i===1 || i===n){
            lineToBePrinted = lineToBePrinted + "* "
        }
        else {
            if(j===1 || j===n){
                lineToBePrinted = lineToBePrinted + "* "
            }
            else{
                lineToBePrinted = lineToBePrinted + "  "
            }
        }
    }
    console.log(lineToBePrinted)
}

//second attemp
let n= 20;
for(let i=1; i<=n; i++){ //row
    let lineToBePrinted = "";
    for(let j=1; j<=n; j++){ //column
        // if(i===1 || i===n){
        //     lineToBePrinted = lineToBePrinted + "* "
        // }
        // else {
        if(j===1 || j===n){
            lineToBePrinted = lineToBePrinted + "* "
        }
        else{
            if(i === 1 || i === n){
                lineToBePrinted = lineToBePrinted + "* "
            }
            else{
                lineToBePrinted = lineToBePrinted + "  "
            }
            
        }
        // }
    }
    console.log(lineToBePrinted)
}

const arr = ['aaaaa', 'bbbbb', 'avaca', 'avgh', 'akshay', 'aditya', 'lplplp']; 
const arr=[5,12,3,5,13,56, 5, 5, 5, 89, 90, 67667, 54, 34, 5, 5, 67, 78, 5];