
//Node REPL

// type coercion
// strict equality

//Rule 1: use const per default, unless it needs to change, then use let 

// const is constant in the assignment. (ikke i værdien)

//variable assigner - const, var, let
const luckyNumber = 4;

//når du deklarerer at en variabel er en int, kan den ikke ændrer sig til en anden type ? immutable???

console.log(luckyNumber);

// JS Data types
// String,  Boolean, Number, BigInt, Object, Symbol, Null, undefined

const person = {
    //key-value pair --> name - key "Mathias" - value
    name: "Mathias"
};

person.name = "Gustav";

person.age = 10002893018;

console.log(person)

const people = [];

people.push("victor");

console.log(people)

// ASI --> som er Automatic semicolon insertion, så det er ikke nødvendigt at bruge semicolon. men man må godt.



