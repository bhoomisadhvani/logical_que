// by using method

const str = "john";

const reverseString = (str) => {
  const arr = str.split("");
  console.log("string arr - 03_reverse_string.js:7", arr);

  const reverseArray = arr.reverse();

  console.log("reverseArray - 03_reverse_string.js:11", reverseArray);

  const reverseString = reverseArray.join("");

  console.log("reveseString - 03_reverse_string.js:15", reverseString);
};

reverseString(str);

// by using loop

const WithoutMethod = (str) => {
  let reserved = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reserved += str[i];
  }

  console.log("reserved - 03_reverse_string.js:29", reserved);
};

WithoutMethod(str);
