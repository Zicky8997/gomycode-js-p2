const reverse = (str) => {
    // We have to split the string because reverse only works on arrays
    return str.split("").reverse().join("");
}

const count_characters = (str) => {
    return str.length;
}
const capitalize_words = (str) => {
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

const min_max = (arr) => {
    return {
        min: Math.min(...arr),
        max: Math.max(...arr)
    };
}
const sum = (arr) => {
    let sum = 0;
    for (let element of arr) {
        sum += element;
    }
    return sum;
}
const customFilter = (arr, condition) => {
  const result = [];
  
  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
}

const factorial = (n) => {
    let sum = 1;
    if(n === 0 || n === 1) {
        return 1;
    }
    if(n < 0) {
        return -1;
    }
    for(let i = 2; i <= n; i++) {
        sum *= i;
    }
    return sum;
}

const prime_number = (n) => {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}
function generateFibonacci(n) {
    if (n <= 0) return [];
    
    if (n === 1) return [0];

    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        let nextNumber = sequence[i - 1] + sequence[i - 2];   
        sequence.push(nextNumber);
    }

    return sequence;
}



console.log(reverse("hello world"));
console.log(count_characters("hello world"));
console.log(capitalize_words("hello world"));
console.log(min_max([16,4,53,36,8,23,42,15]));
console.log(sum([16,4,53,36,8,23,42,15]));
console.log(customFilter([16,4,53,36,8,23,42,15], num => num % 2 === 0));
console.log(factorial(5));
console.log(prime_number(7));
console.log(generateFibonacci(10));