
let country=["Australia","Germany","united states of America"];

function longestcountryname(country){
    let result="Australia";
    for(let i=0; i<country.length; i++){
        if(country[i].length>result.length){
            result=country[i];
        }
    }
    return result;
}
let output=longestcountryname(country);
console.log(output);