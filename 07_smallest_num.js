// 1

const n1 = [1,2,3,4,5,3,2,4,2,1];

const smallNum = Math.min(...n1);

console.log("Smallest Number is - 07_smallest_num.js:7", smallNum);

// 2

const findSmallNum = n1.reduce((acc, curr) => {
  if (curr < acc) {
    acc = curr;
  }

  return acc;
});

console.log("smallest number - 07_smallest_num.js:19", findSmallNum);

// 3

const FindSmall = (n1) => {
  if (n1.length === 0) {
    console.log("array is empty - 07_smallest_num.js:25");
    return;
  }
  let SmallestNum = n1[0];

  for (let i = 1; i < n1.length; i++) {
    if (n1[i] < SmallestNum) {
      SmallestNum = n1[i];
    }
  }

  console.log("smallest number is the - 07_smallest_num.js:36", SmallestNum);
};

FindSmall(n1);