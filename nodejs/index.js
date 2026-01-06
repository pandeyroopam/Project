const val = process.argv.slice(2);
const {add, multiply, divide, subtract, factorial} = require("./calculator"); 
const arg = process.argv.slice(2);
const [command, a, b] = arg;


function isNumber(a){
    return !isNaN(a) && a !== ''
}
       

try{

    if(!command){
        console.log('Invalid command');
    }
    switch(command){
        case 'add': 
            if(!isNumber(a) || !isNumber(b)){
                console.log("Enter the valid Input");
                break;
            }
            console.log("Addition of two number is " + add(Number(a), Number(b)));
            break;
        case 'sub': 
           if(!isNumber(a) || !isNumber(b)){
                console.log("Enter the valid Input");
                break;
            }
            console.log("subtraction of number is "+ subtract(Number(a), Number(b)));
            break;
        
        case 'multiply': 
            if(!isNumber(a) || !isNumber(b)){
                console.log("Enter the valid Input");
                break;
            }
            console.log("Result of product of number is " +multiply(Number(a), Number(b)));
            break;
        
        case 'divide': 
            if(!isNumber(a) || !isNumber(b)){
                console.log("Enter the valid Input");
                break;
            }
            if(Number(b) == 0){
                console.log("Invalid input")
                break;
            }
            console.log("Result of divide : " +divide(Number(a), Number(b)));
            break;
        
        case 'factorial': 
            if(!isNumber(a) || !isNumber(b)){
                console.log("Enter the valid Input");
                break;
            }
            console.log("factorial of number is " + factorial(Number(a)) +  " factorial " + factorial(Number(b)));
             break;

          default:
            console.log(`
                        Invalid command
                        Available commands:
                        add a b
                        sub a b
                        multiply a b
                        divide a b
                        factorial n
                        `);    


        
        
    }

}catch(err){
    console.log('Error '+ err);
}













    
