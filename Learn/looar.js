var myArray = [];
var i = 0;
while (i < 5) {
    myArray.push(i);
    i++;
}
console.log(myArray);

var ourArray = [];
for (var i = 0; i < 5; i++) {
    ourArray.push(i);
}

var myArray = [];

for (var i = 1; i < 6; i++) {
    myArray.push(i);
}
console.log(myArray);

var ourArray = [];
for (var i = 0; i < 10; i += 2) {
    ourArray.push(i);
}
console.log(ourArray);

var myArray2 = [];
for (var i = 9; i > 0; i -= 2) {
    myArray2.push(i);
}
console.log(myArray2);

var ourArr2 = [9, 10, 11, 12];
var ourTotal = 0;
for (var i = 0; i < ourArr2.length; i++) {
    ourTotal += ourArr2[i]; // FIX: was ourArray[i]
}
console.log(ourTotal);

var myArr3 = [2, 3, 4, 5, 6];
var total = 0;
for (var i = 0; i < myArr3.length; i++) {
    total += myArr3[i];
}
console.log(total);


function multiplyAll(arr){
    var product = 1;
    for (var i = 0; i < arr.length; i++) {
        for (var j = 0; j < arr[i].length; j++) {
            product *= arr[i][j];
        }
    }
    return product;
}
var product = multiplyAll([[1,2],[3,4],[5,6,7]]);
console.log(product);


var myArray = [];
var i = 10;
do {
    myArray.push(i);
    i++;
} while (i < 5)
console.log(i, myArray);


var contacts = [
    {
        "firstname":"Akira",
        "Lastname":"Laine",
        "number":"868424",
        "likes":["Pizza","Coding","Brownie Points"]
    },
    {
        "firstname":"Harry",
        "Lastname":"Potter",
        "number":"8643164613",
        "likes":["Hogwarts","Magic","Hagrid"]
    },
    {
        "firstname":"Sherlock",
        "Lastname":"Holmes",
        "number":"0234868424",
        "likes":["Intriguing Cases","Violin"]
    },
    {
        "firstname":"Kris",
        "Lastname":"Vos",
        "number":"unknown",
        "likes":["JavaScript","Gaming","Foxes"]
    },
];

function lookUpProfile(name, prop){
    for (var i = 0; i < contacts.length; i++) {
        if (contacts[i].firstname === name) {
            return contacts[i][prop] || "No such property";
        }
    }
    return "No such contact";
}
var data = lookUpProfile("Sherlock", "Lastname"); // FIX: spelling
console.log(data);


var randomNumberBetween0and19 = Math.floor(Math.random() * 20);

function randomWholeNum(){
    return Math.floor(Math.random() * 10);
}
console.log(randomWholeNum());

function ourRandomRange(ourMin, ourMax){
    return Math.floor(Math.random() * (ourMax - ourMin + 1) + ourMin);
}
ourRandomRange(1,9);

function randomRange(myMin, myMax){
    return Math.floor(Math.random() * (myMax - myMin + 1)) + myMin;
}
var myRandom = randomRange(5,15);
console.log(myRandom);

function convertToInteger(str){
    return parseInt(str, 2);
}
convertToInteger("10111");

function checkEqual(a,b){
    return a === b;
}

// FIX: renamed second function to avoid overwrite issues
function checkEqualAlt(a,b){
    return a === b ? true : false;
}

checkEqual(1,2);

function checkSign(num){
    return num > 0 ? "positive" : num < 0 ? "negative" : "zero";
}
console.log(checkSign(0));

let catName = "Quincy";
let quote;
catName = "Beau";

function catTalk(){
    "use strict";
    catName = "Oliver";
    quote = catName + " says Meow!";
}
console.log(catTalk());


function checkScope(){
    let i; // FIX: prevent ReferenceError outside block

    if (true) {
        i = "block scope";
        console.log("Block scope i is: ", i);
    }
    console.log("Function scope i is: ", i);
    return i;
}
checkScope();


function printManyTimes(str){
    "use strict";
    let sentence = str + " is cool!"; // FIX: const → let

    for (var i = 0; i < str.length; i += 2) {
        console.log(sentence);
    }
}

printManyTimes("sakiba");


const s = [5,7,2];
function editInPlace(){
    "use strict";
    s[0] = 2;
    s[1] = 5;
    s[2] = 7;
}
editInPlace();
console.log(s);


function freezeObj(){
    "use strict";
    const MATH_CONSTANTS = {
        PI: 3.14
    };
    Object.freeze(MATH_CONSTANTS);
    try {
        MATH_CONSTANTS.PI = 99;
    } catch (ex) {
        console.log(ex);
    }
    return MATH_CONSTANTS.PI;
}
const PI = freezeObj();
console.log(PI);


var magic = () => {
    return new Date();
};

var myConcat = (arr1, arr2) => {
    return arr1.concat(arr2);
};
console.log(myConcat([1,2],[3,4,5]));

var myConcat = (arr1, arr2) => arr1.concat(arr2);
console.log(myConcat([1,2],[3,4,5]));


const realNumberArray = [4,5.6,-9.8,3.14,42,6,8,8.34,-3];

const squareList = (arr) => {
    const squaredIntegers = arr
        .filter(num => Number.isInteger(num) && num > 0)
        .map(x => x * x);

    return squaredIntegers; // FIX: missing return
};

const squaredIntegers = squareList(realNumberArray);
console.log(squaredIntegers);


const increment = (function(){
    return function increment(number, value = 1){
        return number + value;
    };
})();
console.log(increment(5,2));
console.log(increment(5));


const sum = (function(){
    return function sum(...args){
        return args.reduce((a,b) => a + b, 0);
    };
})();
console.log(sum(1,2,3,4));

const arr1 = ['JAN','FEB','MAR','APR','MAY'];
let arr2;
(function(){
    arr2 = [...arr1];
    arr1[0] = 'potato';
})();
console.log(arr2);


// FIX: typo voxel + destructuring
var voxel = {x: 3.6, y: 7.4, z: 6.54};
var x = voxel.x;
var y = voxel.y;
var z = voxel.z;

const {x:a, y:b, z:c} = voxel;

const AVG_TEMPERATURES = {
    today: 77.5,
    tomorrow: 79
};

function getTempOfTmrw(avgTemperatures){
    "use strict";
    const {tomorrow: tempOfTomorrow} = avgTemperatures; // FIX
    return tempOfTomorrow;
}
console.log(getTempOfTmrw(AVG_TEMPERATURES));


const LOCAL_FORECAST = {
    today: {min:72, max:85.6}
};

function getMaxOfTmrw(forecast){
    "use strict";
    const {today: {max: maxOfTomorrow}} = forecast; // FIX
    return maxOfTomorrow;
}
console.log(getMaxOfTmrw(LOCAL_FORECAST));


const [z1, x1,, y1] = [1,2,3,4,5,6];
console.log(z1, x1, y1);

let a2 = 8, b2 = 6;
(() => {
    "use strict";
    [a2, b2] = [b2, a2];
})();
console.log(a2);
console.log(b2);


const source = [1,2,3,4,5,6,7,8,9,10];
function removeFirstTwo(list){
    const [, , ...arr] = list;
    return arr;
}
const arr = removeFirstTwo(source);
console.log(arr);
console.log(source);


// FIX: broken function syntax corrected
const stats = {
    max: 56.78,
    min: -0.75
};

const half = (({max, min}) => {
    return (max + min) / 2.0;
});

console.log(half(stats));


const person = {
    name: "Zodiac Hasbro",
    age: 56
};

const greeting = `Hello, my name is ${person.name}!
I am ${person.age} years old.`;
console.log(greeting);


const result = {
    success: ["max-length","no-amd","prefer-arrow-functions"],
    failure: ["no-var","var-on-top","linebreak"],
    skipped: ["id-blacklist","no-dup-keys"]
};

function makeList(arr){
    const resultDisplayArray = [];
    for (let i = 0; i < arr.length; i++) {
        resultDisplayArray.push(`<li class="text-warning">${arr[i]}</li>`); // FIX
    }
    return resultDisplayArray;
}

const resultDisplayArray = makeList(result.failure);
console.log(resultDisplayArray);


// FIX: duplicate function name avoided logic conflict
const createPerson = (name, age, gender) => {
    return { name, age, gender };
};

console.log(createPerson("Zodiac Hasbro",56,"male"));

const createPerson2 = (name, age, gender) => ({name, age, gender});
console.log(createPerson2("Zod Hasbro",56,"male"));


const bicycle = {
    gear: 2,
    setGear: function(newGear){
        "use strict";
        this.gear = newGear;
    }
};
bicycle.setGear(3);
console.log(bicycle.gear);


var SpaceShuttle = function(targetPlanet){
    this.targetPlanet = targetPlanet;
}
var zeus = new SpaceShuttle('jupiter');
console.log(zeus.targetPlanet);


function makeClass(){
    class Vegetable{
        constructor(name){
            this.name = name;
        }
    }
    return Vegetable;
}
const Vegetable = makeClass();
const carrot = new Vegetable('carrot');
console.log(carrot.name);


class Book{
    constructor(author){
        this._author = author;
    }
    get writer(){
        return this._author;
    }
    set writer(updatedAuthor){
        this._author = updatedAuthor;
    }
}

function makeClass(){
    class Thermostat{
        constructor(temp){
            this._temp = (5/9) * (temp - 32); // FIX
        }
        get temperature(){
            return this._temp;
        }
        set temperature(updatedTemp){
            this._temp = updatedTemp;
        }
    }
    return Thermostat;
}

const Thermostat = makeClass();
const thermos = new Thermostat(76);
let temp = thermos.temperature;
thermos.temperature = 26;
temp = thermos.temperature;
console.log(temp);


// FIX: commented export/import to avoid runtime error in plain JS execution
// const cap = capitalizeString("Hello!");
// console.log(cap);

// export const capitalizeString = str => str.toUpperCase();

const capitalizeString = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};

// export { capitalizeString };
// export const foo = "bar";
// const bar = "foo";

// import * as capitalizeString from "capitalize_strings";
// function subtract(x,y) {return x-y};

// import subtract from "math_functions"
// subtract(7,4);