// 1

const num = [2,3,4,1,3,3,5,3,22,];

const Value = (num) => {
  const max = Math.max(...num);

  console.log("max num - 06_largest_num.js:8", max);
};

Value(num);

// 2

const maxValue = num.reduce((acc, curr) => {
  if (curr > acc) {
    acc = curr;
  }
  return curr;
});

console.log("max num - 06_largest_num.js:22", maxValue);

// 3

const LargestNum = (num) => {
  let largest = 0;

  for (let i = 0; i < num.length; i++) {
    if (num[i] > largest) {
      largest = num[i];
    }
  }

  console.log("largest num is - 06_largest_num.js:35", largest);
};

LargestNum(num)