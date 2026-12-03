
let word = "hello";

const checkPalindrome = (word) => {
  const cleanedWord = word.toLowerCase();
  const reverseWord = cleanedWord.split("").reverse().join("");

  // check forward and backward is same or not

  if (cleanedWord === reverseWord) {
    console.log("given string is palindrome - 05_palindrome.js:11", word);
  } else {
    console.log("given string is not palindrome - 05_palindrome.js:13");
  }
};

checkPalindrome(word);

//  without method

const checkPalindromeString = (str) => {
  let cleanedword = str.toLowerCase();

  let reversed = "";

  for (let i = cleanedword.length - 1; i >= 0; i--) {
    reversed += cleanedword[i];
  }

  cleanedword == reversed
    ? console.log("given string is palindrome - 05_palindrome.js:31", str)
    : console.log("given string is not palindrome - 05_palindrome.js:32");
};

checkPalindromeString(word);