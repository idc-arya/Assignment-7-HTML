let nums1 = [2, 3, 4, 5];
let squareArray = nums1.map(function (n) {
  return n * n;
});
console.log("Output 1 - Squares of numbers:", squareArray);

let userNames = ["rahul", "priya", "amit", "sneha"];
let capitalizedNames = userNames.map(function (str) {
  return str.toUpperCase();
});
console.log("Output 2 - Uppercase Names:", capitalizedNames);

let priceList = [100, 250, 500, 1000];
let revisedPrices = priceList.map(function (val) {
  return val + (val * 0.10);
});
console.log("Output 3 - Prices with 10% increase:", revisedPrices);

let nums2 = [12, 25, 8, 30, 19, 45, 20];
let numbersOver20 = nums2.filter(function (x) {
  return x > 20;
});
console.log("Output 4 - Numbers greater than 20:", numbersOver20);

let studentData = [
  { name: "Rahul", marks: 45 },
  { name: "Priya", marks: 78 },
  { name: "Amit", marks: 52 },
  { name: "Rohan", marks: 38 }
];
let passedStudentsList = studentData.filter(function (std) {
  return std.marks > 50;
});
console.log("Output 5 - Students with marks > 50:", passedStudentsList);

let productCatalog = [
  { name: "Phone", price: 15000 },
  { name: "Laptop", price: 45000 },
  { name: "Headphones", price: 2500 },
  { name: "Tablet", price: 22000 }
];
let budgetProducts = productCatalog.filter(function (prod) {
  return prod.price < 20000;
});
console.log("Output 6 - Products under 20000:", budgetProducts);

let nums3 = [10, 20, 30, 40, 50];
let grandTotal = nums3.reduce(function (sum, currentVal) {
  return sum + currentVal;
}, 0);
console.log("Output 7 - Sum of all numbers:", grandTotal);

let shoppingCart = [
  { item: "Shirt", price: 800 },
  { item: "Jeans", price: 1500 },
  { item: "Shoes", price: 2200 }
];
let totalShoppingCost = shoppingCart.reduce(function (total, item) {
  return total + item.price;
}, 0);
console.log("Output 8 - Total Shopping Cost:", totalShoppingCost);

let nums4 = [15, 35, 22, 40, 55, 28, 32];
let countOver30 = nums4.reduce(function (tally, val) {
  if (val > 30) {
    return tally + 1;
  }
  return tally;
}, 0);
console.log("Output 9 - Count of numbers above 30:", countOver30);

let nums5 = [3, 6, 8, 2, 10, 4];
let combinedResult = nums5
  .filter(function (n) {
    return n > 5;
  })
  .map(function (n) {
    return n * 2;
  })
  .reduce(function (acc, n) {
    return acc + n;
  }, 0);
console.log("Output 10 - Filter (>5), Double and Sum result:", combinedResult);

let learners = [
  { name: "Rahul", marks: 55 },
  { name: "Priya", marks: 75 },
  { name: "Amit", marks: 62 },
  { name: "Sneha", marks: 80 }
];
let qualifiedLearners = learners.filter(function (s) {
  return s.marks >= 60;
});
let qualifiedStudentNames = qualifiedLearners.map(function (s) {
  return s.name;
});
let qualifiedStudentTotalMarks = qualifiedLearners.reduce(function (sum, s) {
  return sum + s.marks;
}, 0);
console.log("Output 11A - Qualified Students (>=60):", qualifiedStudentNames);
console.log("Output 11B - Total marks of qualified students:", qualifiedStudentTotalMarks);

let purchasedItems = [
  { item: "Notebook", price: 40, qty: 3 },
  { item: "Pen", price: 10, qty: 5 },
  { item: "Bag", price: 500, qty: 1 }
];
let totalInvoice = purchasedItems.reduce(function (acc, entry) {
  return acc + (entry.price * entry.qty);
}, 0);
console.log("Output 12 - Total Shopping Bill (Price * Quantity):", totalInvoice);
