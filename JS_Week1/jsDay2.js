//divisible by 5 from 1 to 50

for(i=1; i<=50; i++) {
    if(i%5 == 0){
       console.log(i);
    }
}

//print odd number 1 to 20
 
for(i=1;i<=20;i++) {
    if(i%2!==0) {
       console.log(i);
    }
}


//check if number is positive, negative or zero
function checkNumberType(num) {
    if (num > 0) {
        return "Positive";
    } 
    else if (num < 0) {
        return "Negative";
    } 
    else {
        return "Zero";
    }
}

let number = -10;

console.log(checkNumberType(number));


//using If else
function launchBrowser(browserName) {
    if (browserName === "chrome") {
        console.log("Launching Chrome browser");
    }
    else {
        console.log("Launching " + browserName + " browser");
    }
}

launchBrowser("chrome");
launchBrowser("firefox");

//using switch case
function runTests(testType) {
    switch (testType) {
        case "smoke":
            console.log("Executing Smoke Testing");
            break;

        case "sanity":
            console.log("Executing Sanity Testing");
            break;

        case "regression":
            console.log("Executing Regression Testing");
            break;

        default:
            console.log("Executing Smoke Testing");
    }
}

runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("functional");

//print squre in reverse order
for (let i = 10; i >= 1; i--) {
    let square = i * i;
    console.log(square);
}



// Global scope
let genderType = "female";

function printGender() {

    // Function scope
    let color = "brown";

    if (genderType.startsWith("female")) {

        // Function-scoped because var is used
        var age = 30;

        // Block-scoped because let is used
        let color = "pink";

        console.log("Inside if block color: " + color);
    }

    console.log("Outside if block age: " + age);
    console.log("Outside if block color: " + color);
}

// First function call
printGender();

console.log("Global genderType: " + genderType);

// Change global variable
genderType = "male";

// Second function call
printGender();

console.log("Updated global genderType: " + genderType);