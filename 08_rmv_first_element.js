// Array

const fruits = ["banana", "strawberry", "kiwi"];

console.log("fruits  before - 08_rmv_first_element.js:5", fruits);

const removedItem = fruits.shift();

console.log("fruits  after - 08_rmv_first_element.js:9", fruits);


// using loop

const fruits2 = ["banana", "strawberry", "kiwi"];

const rmvFirstElement = (fruits2) => {
  const newArr = [];

  for (let i = 1; i < fruits2.length; i++) {
    newArr.push(fruits2[i]);
  }
  console.log("new array - 08_rmv_first_element.js:22", newArr);
};

rmvFirstElement(fruits2);


// another method


// slice method

const fruits3 = ["banana", "strawberry", "kiwi"];

const slicemethodfruit = fruits3.slice(1);

console.log("using slice - 08_rmv_first_element.js:37", slicemethodfruit);
