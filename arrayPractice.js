// intializing the arrays
groceryList = ["eggs", "milk", "bread", "broccoli", "strawberries"];
priceArray = [5, 6, 10];

// logging entire arrays
console.log(groceryList)
console.log(priceArray)

// logging 3 things
console.log(groceryList[1])
console.log(groceryList[4])
console.log(priceArray[2])

// logging two prices
console.log(priceArray[0])
console.log(priceArray[1])

// for loop alternative
for (let i = 0; i < groceryList.length; i++) {
  if (groceryList[i].length > 5) {
    console.log(groceryList[i]); // Logs all the items that have greater than 5 characters
  }
}
