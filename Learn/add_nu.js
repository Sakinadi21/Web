var sum=10+10;
console.log(sum)

var diff=50-40;
console.log(diff)

var product =8*19
console.log(product)

var quotient=66/33;
console.log(quotient)

var myVar=87;
myVar++;
myVar--;

var ourDecimal=5.7
var myDecimal=0.009

var product =2.0*2.5;
console.log(product)

var quotient=4.4/2.0;
console.log(quotient)

var remainder;
remainder =11%3;
console.log(remainder)


var a=4;
var b=17;
var c=12;

a+=12;
b+=8;
c+=7;

//compound assignment with argumented subtraction
a-=6;
b-=15;
c-=11;
//compound assignment with argumented multipliction
a*=5;
b*=3;
c*=11;
//compound assignment with argumented divison
a/=12;
b/=3;
c/=11;

var firstName = "Alan";
var lastName = "Turing";

var myFirstName="Beau";
var myLastName ="Carnes";

//Escaping Literal Quotes in Strings
var myStr =" I am a \"double quoted\" string inside \"double quotes\"";
console.log(myStr)

var myStr ='<a href="http://www.ex.com"target ="_blank">link</a>';
console.log(myStr)

var myStr = "FirstLine\n\t\SecondLine\nThirdLine"
console.log(myStr)

//Concating strings with Plus Operator
var ourStr="I come first. "+"I come second.";
var myStr="This is the start."+"This is the end."
console.log(myStr)


var ourStr="I come  first. ";
ourStr += "I come second";

var myStr ="This is the first sentence."
myStr+="This is the second sentence"
console.log(myStr);

//Appending Variables to Strings
var anAdjective = "awesome!";
var ourStr = " is";
ourStr += anAdjective;

var someAdjective = "worthwhile";
var myStr = "Learning to code is";
myStr += someAdjective;


//Find Length of String
var firstNameLength=0;
var firstName ="Ada";
firstNameLength = firstName.length;

//SetUp
var lastNameLength =0;
var lastName = "Lovelace";

lastNameLength =lastName.length;
console.log(lastNameLength)


var firstName ="Ada";
firstLetterOfFirstName = firstName[0];

//Setup
var firstLetterOfFirstName = firstName[0];
//setup
var firstLetterOfFirstName = " ";
var lastName = "Lovelace";

firstLetterOfLastName = lastName[0];
console.log(firstLetterOfLastName)

var myStr="Jello";
myStr[0]="Hello";
console.log(myStr)

//Bracket Notation to Find Nth Character in String
var firstName ="Ada";
var secondLetterFirstName = firstName[1];
var lastName ="Lovelace";
var thirdLetterOfLastName = lastName[2];


var firstName ="Ada";
var thirdToLastLetterFirstName = firstName[firstName.length-3];
var lastName ="Lovelace";
var secondToLastLetterOfLastName = lastName[lastName.length-2];