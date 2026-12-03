let marks = [78, 45, 32, 90, 65];

let originalText = "";
marks.forEach(function (mark, index) {
  if (index > 0) {
    originalText = originalText + ", ";
  }
  originalText = originalText + mark;
});

let passed = marks.filter(function (mark) {
  return mark >= 40;
});

let updated = marks.map(function (mark) {
  return mark + 5;
});

function calculateAverage(list) {
  let total = list.reduce(function (sum, mark) {
    return sum + mark;
  }, 0);
  return total / list.length;
}

console.log("Original Marks: " + originalText);
console.log("");
console.log("Passed Students: " + passed.join(", "));
console.log("");
console.log("Updated Marks: " + updated.join(", "));
console.log("");
console.log("Average Marks: " + calculateAverage(marks));