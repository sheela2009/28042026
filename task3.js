function studentForm(name, age, course) {
    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Course:", course);
}

studentForm("Naveen", 22, "MERN");

function calc(a, b) {
    console.log("Addition:", a + b);
    console.log("Subtraction:", a - b);
    console.log("Multiplication:", a * b);
    console.log("Division:", a / b);
}


calc(10, 5);

function greet(name) {
    console.log("Hello", name);
}


greet("Kamal");
greet("Praveen");
greet("Sai");

function square(num) {
    return num * num;
}


let result = square(10);
console.log(result); 

function testScope() {
    let secret = "javascript";
    console.log("Inside function:", secret);
}


testScope();


//console.log("Outside function:", secret);//not accessible outside the funtion

let boys = ["car", "bike"];
let girls = ["doll", "teddy"];

let toys = [...boys, ...girls];

console.log(toys);

function sumAll(...nums) {
    let total = 0;

    for (let num of nums) {
        total += num;
    }

    return total;
}


console.log(sumAll(10, 20, 30, 40));

let colors = ["red", "green", "blue"];


let [c1, c2, c3] = colors;


console.log(c1);
console.log(c2);
console.log(c3);

let emp = {
    name: "Naveen",
    role: "Developer",
    salary: "5LPA"
};


let { name, role } = emp;


console.log(name, role);

function* offerGenerator() {
    yield "10% cashback";
    yield "20% cashback";
    yield "50% cashback";
    yield "Try again";
    return "No more offers";
}

let offers = offerGenerator();

console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);

function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        }
    }
}


console.log(add(10)(20)(30)); 

function marks(...nums) {
    let total = 0;

    for (let num of nums) {
        total += num;
    }

    let average = total / nums.length;

    console.log("Total =", total);
    console.log("Average =", average);
}


marks(80, 90, 70, 60);

function register(name, role, ...skills) {
    console.log("Name:", name);
    console.log("Role:", role);
    console.log("Skills:", skills.join(", "));
}


register("Naveen", "Frontend", "HTML", "CSS", "JS", "React");