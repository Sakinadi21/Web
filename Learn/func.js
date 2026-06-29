function ourReusableFunction() {
  console.log("Heyya,World");
}
ourReusableFunction();
function reusableFunction() {
  console.log("Hi World");
}
reusableFunction();

function ourFunctionWithArgs(a, b) {
  console.log(a - b);
}
ourFunctionWithArgs(12, 5);

function FunctionWithArgs(a, b) {
  console.log(a + b);
}
FunctionWithArgs(10, 5);

var myGlobal = 10;
function fun1() {
  oopsGlobal = 5;
}
function fun2() {
  var output = "";
  if (typeof myGlobal != "undefined") {
    output += "myGlobal: " + myGlobal;
  }

  if (typeof oopsGlobal != "undefined") {
    output += " oopsGlobal: " + oopsGlobal;
  }
  console.log(output);
}
fun1();
fun2();

// function myLocalScope(){
//     var myVar = 5;
//     console.log(myVar);
// }
// myLocalScope();
// console.log(myVar);

var outerWear = "T-shirt";
function myOutfit() {
  var outerWear = "T-shirt_2";

  return outerWear;
}
console.log(myOutfit());
console.log(outerWear);

function minusSeven(num) {
  return num - 7;
}
console.log(minusSeven(10));

function timesFive(num) {
  return num * 5;
}
console.log(timesFive(5));

var sum = 0;
function addThree() {
  sum = sum + 3;
}

function addFive() {
  sum += 5;
}

var changed = 0;

function change(num) {
  return (num + 5) / 3;
}

changed = change(10);

var processed = 0;
function processArg(num) {
  return (num + 3) / 5;
}

processed = processArg(7);

function nextInLine(arr, item) {
  arr.push(item);
  return arr.shift();
}

var testArr = [1, 2, 3, 4, 5];
console.log("Before: " + JSON.stringify(testArr));
console.log(nextInLine(testArr, 6));
console.log("After: " + JSON.stringify(testArr));

function welcomeToBooleans() {
  return true;
}

function ourTrueOrFalse(isItTrue) {
  if (isItTrue) {
    return "Yes,it's true";
  }
  return "No,it's false";
}
function trueOrFalse(wasThatTrue) {
  if (wasThatTrue) {
    return "Yes,that was true";
  }
  return "No,that was false";
}
console.log(trueOrFalse(true));

function testEqual(val) {
  if (val == 12) {
    return "Equal";
  }
  return "Not Equal";
}

console.log(testEqual(10));

function testStrict(val) {
  if (val == 7) {
    return "Equal";
  }
  return "Not Equal";
}
console.log(testStrict(10));

function compareEquality(a, b) {
  if (a == b) {
    return "Equal";
  }
  return "Not Equal";
}

console.log(compareEquality(10, "10"));

function testNotEqual(val) {
  if (val != 99) {
    return "Equal";
  }
  return "Not Equal";
}

console.log(compareEquality(10));

function testStrictNotEqual(val) {
  if (val != 17) {
    return "Not Equal";
  }
  return "Equal";
}
console.log(testStrictNotEqual(10));

function testGreaterThan(val) {
  if (val > 100) {
    return "Over 100";
  }

  if (val > 10) {
    return "Over 10";
  }

  return "10 or Under";
}
console.log(testGreaterThan(10));

function testLessThan(val) {
  if (val < 25) {
    return "Under 25";
  }
  if (val < 55) {
    return "Under 55";
  }

  return "55 or Over";
}
console.log(testLessThan(10));

function testLessOrEqual(val) {
  if (val <= 12) {
    return "Smaller than or equal to 12";
  }
  if (val <= 24) {
    return "Smaller than or equal to 24";
  }
  return "More than 24";
}
console.log(testLessOrEqual(10));

function testLogicalAnd(val) {
  if (val <= 50 && val >= 25) {
    return "Yes";
  }

  return "No";
}
testLogicalAnd(10);

function testLogicalOr(val) {
  if (val < 10 || val > 20) {
    return "Outside";
  }
  return "Inside";
}
testLogicalOr(15);

function testElse(val) {
  var result = "";

  if (val > 5) {
    result = "Bigger than 5";
  }
  if (val <= 5) {
    result = "5 or Smaller";
  }
  return result;
}

function testElseIf(val) {
  if (val > 10) {
    return "Greater than 10";
  } else if (val < 5) {
    return "Smaller than 5";
  }
  return "Between 5 and 10";
}
testElseIf(7);

function orderMyLogic(val) {
  if (val < 10) {
    return "less than 10";
  } else if (val < 5) {
    return "Less than 5";
  } else {
    return "Greater than or equal to 10";
  }
}
console.log(orderMyLogic(7));

function testSize(num) {
  return "Change me";
}
testSize(7);

function testSize(num) {
  if (num < 5) {
    return "Tiny";
  } else if (num < 10) {
    return "Small";
  } else if (num < 15) {
    return "Medium";
  } else if (num < 20) {
    return "Large";
  } else {
    return "Huge";
  }
}
console.log(testSize(20));

var names = [
  "Hole-in-one!",
  "Eagle",
  "Birdie",
  "Par",
  "Bogey",
  "Double Bogey",
  "Jay",
];
function golfScore(par, strokes) {
  if (strokes == 1) {
    return names[0];
  } else if (strokes <= par - 2) {
    return names[1];
  } else if (strokes <= par - 1) {
    return names[2];
  } else if (strokes <= par) {
    return names[3];
  } else if (strokes <= par + 1) {
    return names[4];
  } else if (strokes <= par + 2) {
    return names[5];
  } else if (strokes <= par + 3) {
    return names[6];
  }
}
console.log(golfScore(5, 4));

function caseInSwitch(val) {
  var answer = "";
  switch (val) {
    case 1:
      answer = "alpha";
      break;
    case 2:
      answer = "beta";
      break;
    case 3:
      answer = "alpha";
      break;
    case 4:
      answer = "beta";
      break;
    default:
      answer = "stuff";
      break;

  }
  return answer;
}

console.log(caseInSwitch(1));


// function sequentialSizes(val){
//     var answer="";
//     switch(val){
//         case 1:
//         case 2:
//         case 3:
//             answer ="Low";
//             break;
//         case 4:
//         case 5:
//         case 6:
//             answer ="Mid";
//             break;
//         case 7:
//         case 8:
//         case 9:
//             answer ="High";
//             break;
//     }
//     return answer;
// }

// function chainToSwitch(val){
//     var answer="";

//     if (val === "bob"){
//         answer ="Marley";
//          break;
//     }else if (val===42){
//         answer ="The answer";
//          break;
//     }else if (val===1){
//         answer ="There is no #1";
//          break;
//     }else if (val===99){
//         answer ="Missed me by this much!";
//          break;
//     }else if (val===7){
//         answer ="Ate Nine";
//          break;
//     }
//     return answer;

// }


function isLess(a, b) {
  if (a < b) {
    return true;
  } else {
    return false;
  }
}
isLess(10, 15);

function abTest(a, b) {
  if (a < 0 || b < 0) {
    return undefined;
  }
  return Math.round(Math.pow(Math.sqrt(a) + Math.sqrt(b), 2));
}
console.log(abTest(-2, 2));

var count = 0;
function cc(card) {
  switch (card) {
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
      count++;
      break;
    case 7:
    case 10:
    case "J":
    case "K":
    case "A":
      count--;
      break;

  }
  return "Change Me!";
}

cc(2);
cc(3);
cc(7);
cc('K');
cc('A');
console.log(cc(4))


var holdbet = 'Hold'
if (count > 0) {
  holdbet = 'Bet'
} return count + " " + holdbet;


var ourDog = {
  "name": "Camper",
  "legs": 4,
  "tails": 1,
  "friends": ["everything!"]
};


var myDog = {
  "name": "Quincy",
  "legs": 3,
  "tails": 2,
  "friends": []
};


var testObj = {
  "an entree": "hamburger",
  "my side": "vegges",
  "the drink": "water"
};

var entreeValue = testObj["an entree"];
var drinkValue = testObj['the drink'];


var testObj = {
  12: "Namath",
  16: "Montana",
  19: "Unitas"
};
var playerNumber = 16;
var player = testObj[playerNumber];


var ourDog = {
  "name": "Camper",
  "legs": 4,
  "tails": 1,
  "friends": ["everything!"]
};
ourDog.name = "Happy Camper";
ourDog.bark = "bow-wow";

delete ourDog.tails;

var myDog = {
  "name": "Coder",
  "legs": 4,
  "tails": 1,
  "friends": ["Code cap"]
};
delete myDog.legs
myDog.name = "Happy Camper";
myDog['bark'] = "woof!"

function phoneticlookup(val) {
  var result = "";

  var lookup = {
    "alpha": "Adams",
    "bravo": "Boston",
    "charlie": "Chicago",
    "delta": "Denver",
    "echo": "Easy"
  };
  result = lookup[val];
  return result;
}
console.log(phoneticlookup("charlie"));

var myMusic = [
  {
    "artist": "Billy Joel",
    "title": "Piano Man",
    "release_year": 1973,
    "formats": [
      "CD",
      "8T",
      "LP"
    ],
    "gold": true
  },
  {
    "artist": "Beau",
    "title": "Cereal Man",
    "release_year": 2003,
    "formats": [
      "YouTube video"

    ]
  }
];

var myStorage = {
  "car": {
    "inside": {
      "glove box": "maps",
      "passenger seat": "crumbs"
    },
    "outside": {
      "trunk": "jack"
    }
  }
};
var gloveBoxContents = myStorage.car.inside["glove box"];
console.log(gloveBoxContents)

var myPlants = [
  {
    type: "flowers",
    list: [
      "rose",
      "tulip",
      "dandelion"
    ]
  },
  {
    type: "trees",
    list: [
      "fir",
      "pine",
      "birch"
    ]
  }
];


var collection = {
  "2548": {
    "album": "Slippery when met",
    "artist": "Bon jovi",
    "tracks": [
      "Let it Rock",
      "You give love a Bad Name"
    ]
  },
  "2468": {
    "album": "1999",
    "artist": "Prince",
    "tracks": [
      "1999",
      "little Red corvette"
    ]
  },
  "1245": {
    "artist": "Robert Palmer",
    "tracks": []


  },
  "5493": {
    "album": "ABBA Gold"
  }

};
var collectionCopy = JSON.parse(JSON.stringify(collection));
function updateRecords(id, prop, value) {
  if(value ===""){
    delete collection[id][prop];
  }else if(prop ==="tracks"){
    collection[id][prop]=collection[id][prop] ||[];
    collection[id][prop].push(value);
  }else{
    collection[id][prop]=value;
  }
  return collection;
}
updateRecords(2468,"tracks","test");
console.log(updateRecords(5439,"artist","ABBA"));