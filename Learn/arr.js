var ourArray =["John",23];
var myArray=["Quincy",1];

var ourArr=[["the universe",42],["everything",100101]];
var myArr=[["Bulls",23],["White Sox",45]];

var ourAr=[50,60,70];
var ourData =ourAr[0];

var myAr=[50,60,70];
var myData =myAr[0];
console.log(myData);

var ourArray1 =[18,64,99];
ourArray1[1]=45;

var myArray1 =[18,64,99];
myArray1[0]=45;
console.log(myArray1)

var myArr =[[1,2,3],[4,5,6],[7,8,9],[[10,11,12],13,14]];
var myDat=myArr[2][1];
console.log(myDat);


var  ourArray =["Stimpson","J","cat"];
ourArray.push(["happy","joy"]);
var myArray =[["John,23"],["cat",2]];
myArray.push(["dog",3])
console.log(myArray)


var removedFromMyArray = myArray.pop();
console.log(myArray)


var ourArray =["Simpson","J",["cat"]];
var removedFromOurArray = ourArray.shift();
var myArray =[["John",23],["dog",3]];
var removedFromOurArray=myArray.shift(); 
console.log(ourArray)

var ourArray =["Simpson","J","cat"];
ourArray.shift();
ourArray.unshift("Happy");
console.log(ourArray)
var myArray = [["John",23],["dog",3]];
myArray.shift();
myArray.unshift(["Paul",35]);
console.log(myArray)

var myList =[["cereal",3],["milk",2],["bananas",3],["juice",2],["eggs",6]];
console.log(myList)