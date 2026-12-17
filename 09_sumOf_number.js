const num = [3,4,5,64,3,5,3,4,56,6];

const sum = (num) => {
  let sum = 0;

  for (let i = 0; i < num.length; i++) {
    sum += num[i];
  }
  console.log("sum is - 09_sumOf_number.js:9", sum);
};

sum(num);


// using for of loop


const total = (num) => {
  let sum = 0;

  for (let i of num) {
    sum += i;
  }

  console.log("sum - 09_sumOf_number.js:25", sum);
};

total(num);

// hoc reduce method

const sum1 = num.reduce((acc, curr) => {
  acc += curr;
  return acc;
});

console.log("Sum - 09_sumOf_number.js:37", sum1);