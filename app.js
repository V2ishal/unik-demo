/// higher order function
function oddEvenFactory(){
    if(request=="odd"){
        return function(n){
    console.log(!(n%2==0));
   }
 }
 else if(request=="even"){
       return function(n){
    console.log(n%2==0);
 }
}
}
let request="odd";
let oddfunctionstore=oddEvenFactory(request);
console.log(oddfunctionstore);


oddfunctionstore(3);

