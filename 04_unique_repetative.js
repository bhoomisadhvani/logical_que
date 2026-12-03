const num = [1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9, 1, 2];

const findValue = (num) => {
  let count = {};
  let uniqueVal = [];
  let repetative = [];

  for (let n of num) {
    if (count[n]) {
      count[n] += 1;
    } else {
      count[n] = 1;
    }
  }

  for (let key in count) {
    if (count[key] === 1) {
      uniqueVal.push(Number(key));
    } else {
      repetative.push(Number(key));
    }
  }

  console.log("count - 04_unique_repetative.js:24", count);
  console.log("uniqueValue - 04_unique_repetative.js:25", uniqueVal);

  console.log("repetative - 04_unique_repetative.js:27", repetative);
};


findValue(num);