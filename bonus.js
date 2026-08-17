function commonPrifix (strs){
let prifix = strs[0]
let finalString;
for (let j = 1; j < strs.length; j++) {
     finalString ="";
    for (let i =0 ; i< prifix.length;i++ ){
         if(prifix[i]==strs[j][i]){
             finalString +=prifix[i]
        }
        prifix=finalString;
    }
   
}
 if(finalString){
        return finalString
    }else{
        return ""
    }

}
console.log(commonPrifix(["flower", "flow", "flight"]))



