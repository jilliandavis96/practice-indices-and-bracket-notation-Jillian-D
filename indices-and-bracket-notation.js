//Task 1: 
let movieShelf = [
    ["Barbie", "Mean Girls", "Cruel Intentions"],
    ["Blink Twice", "My Old Ass", "Wild Things"],
    ["Scary Movie 2", "Lion King", "Moana"]
];

//Task 2:
console.log(movieShelf[0][0]);
console.log(movieShelf[0][1]);
console.log(movieShelf[0][2]);
console.log(movieShelf[1][0]);
console.log(movieShelf[1][1]);
console.log(movieShelf[1][2]);
console.log(movieShelf[2][0]);
console.log(movieShelf[2][1]);
console.log(movieShelf[2][2]);

//Task 3: 
let row = 0;
let item = 0;
console.log(movieShelf[row][item]);
row = 0;
item = 1;
console.log(movieShelf[row][item]);
row = 0;
item = 2;
console.log(movieShelf[row][item]);
row = 1
item = 0
console.log(movieShelf[row][item]);
row = 1;
item = 1;
console.log(movieShelf[row][item]);
row = 1;
item = 2;
console.log(movieShelf[row][item]);
row = 2;
item = 0;
console.log(movieShelf[row][item]);
row = 2;
item = 1;
console.log(movieShelf[row][item]);
row = 2;
item = 2;
console.log(movieShelf[row][item]);

//Task 4
console.log("Shelf 2:");
for (let i = 0; i < movieShelf[1].length; i++) {
    console.log(movieShelf[1][i]);
}