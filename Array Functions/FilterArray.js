function filterArray(arr, conditionFunc) {
  return arr.filter(conditionFunc);
}

// Example: Filter even numbers
console.log(filterArray([1, 2, 3, 4, 5], x => x % 2 === 0)); // [2, 4]
