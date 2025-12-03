//Question # 1
var num1 = [1,2,3,91,5,6,7,8,9,41,1];
var Largest = num1[0];

for (var i = 0;i<num1.length;i++){
  if(num1[i] > Largest){
   Largest = num1[i]; 
  }
}
console.log("Array Number" , num1);
console.log("The Largest Number in Array" , Largest);

//Question # 2
var num2 = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
var number3 = 0;
for (var i = 1;i<=num2.length;i++){
  if(i % 2 == 0){
   console.log("Even Number :" ,i); 
    number3++
  }
}
console.log("Total Even Number",number3 );

//Question # 3
var num4 = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

for (var i = num4.length-1;i>=0;i--){
  console.log("Recersr Array :",num4[i]); 
} 

//Question # 4
var num5 = [1,2,3,4,5,6,3,8,9,10,11,12,12,14,15,16,17,18,19,1];
var arr = [];

for (var i = 0;i<num5.length;i++){
  if(num2.indexOf(num5[i]) == i){
    arr.push(num5[i]);
  }
}
console.log("Remove Dupicate :", arr);

//Question # 5
var num6 = [10,10,10,10,10,10,10,10,10,10,16];
var Sum = 0;

for (var i = 0;i<num6.length;i++){
 Sum = Sum + num6[i];
}
console.log("Sum of All Element :", Sum);

//Question # 6
var Alphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
var empTy = [];
for(var i = 0;i<Alphabet.length;i++){
  if(Alphabet[i] == "a" || Alphabet[i] == "e" || Alphabet[i] == "i" || Alphabet[i] == "o" || Alphabet[i] == "u" ){
    empTy.push(Alphabet[i])
    
  }
}
console.log("Vowels :",empTy);

////Question # 9
var Name = ["ali Raza", "talha", "muzammil", "yaseen"];

var capitalized = Name.map(function(n) {
  return n.charAt(0).toUpperCase() + n.slice(1);
});

var result = capitalized.join(", ");

console.log(result);