//create a function that returns the concatenation of all sstring in an array
let str=['hii','hello','bye','!'];

function concat(){
       let store="";

       for(let i=0; i<str.length; i++){
              store+=str[i];
       }
       return store;
}
console.log(concat(str));