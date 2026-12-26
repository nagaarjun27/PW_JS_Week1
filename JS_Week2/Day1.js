//reverse a string using for loop
function reverseString() {
    let str = "Testleaf";
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }

    console.log(reversed);
}

reverseString();

//find duplicates in an array
let num = [56, 78, 90, 23, 90, 76, 43, 56];

function findDuplicates() {
    for (let i = 0; i < num.length; i++) {
        for (let j = i + 1; j < num.length; j++) {
            if (num[i] === num[j]) {
                console.log("Duplicate number: " + num[i]);
            }
        }
    }
}

findDuplicates();
