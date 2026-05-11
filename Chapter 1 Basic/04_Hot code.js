console.log ("example of hot code");

function add(a,b){
    return a+b;
}
let result = add(10,20);
 for(let i=0; i<100000; i++){
    result = add(result,i,i++);
 }
 console.log("After 100000 calls, the result is "+result);