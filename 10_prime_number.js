//  prime number is a number that cannot be divided evenly by any number other than 1 and itself.

const PrimeNum = (num) => {
  if (num <= 1) {
    return console.log(num, "is not prime number - 10_prime_number.js:5");
  }
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return console.log(num, "is not prime number - 10_prime_number.js:9");
    }
  }
  return console.log(num, "is prime number - 10_prime_number.js:12");
};

PrimeNum(11);
