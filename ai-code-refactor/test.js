function add(a, b) {
  var result = a + b;
  return result;
}

function greet(name) {
  var message = "Hello, " + name + "!";
  console.log(message);
}

var numbers = [1, 2, 3, 4, 5];
var sum = 0;
for (var i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

greet("John");
console.log("Sum: " + sum);