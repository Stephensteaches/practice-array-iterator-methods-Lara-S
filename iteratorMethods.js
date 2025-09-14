// using the forEach method to log each city to the console in uppercase letters
let favCities = ['Malmo', 'Stockholm', 'Gothenburg', 'Copenhagen', 'Seattle']; //an array of my favorite cities
favCities.forEach(city => {
    console.log(city.toUpperCase());
});
// expected output: MALMO, STOCKHOLM, GOTHENBURG, COPENHAGEN, SEATTLE

//using the map method to create a new array from an existing array of numbers, where the new array will contain the square of each of the original numbers
let numbers = [1, 2, 3, 4, 5]; //an array of numbers 1 through 5
let squaredNumbers = numbers.map(num => num * num); //creating a new array with the square of each number
console.log(squaredNumbers); 
// expected output: [1, 4, 9, 16, 25]

// using the filter method to create a new array of scores above 80 from an existing array of six scores
let scores = [85, 42, 90, 75, 30, 100]; //an array of six scores
let highScores = scores.filter(score => score > 80); //creating a new array with scores above 80
console.log(highScores); 
// expected output: [85, 90, 100]

//using the find method and the findIndex method to locate a food with over four letters in it from a list of six different foods
let favoriteFoods = ["cheeseburger", "gyro", "lasagna", "pancakes", "pizza", "pot roast"]; //an array of six different foods
let longFood = favoriteFoods.find(food => food.length > 4); //finding the first food with over four letters
console.log(longFood); 
// expected output: "cheeseburger"
let longFoodIndex = favoriteFoods.findIndex(food => food.length > 4); //finding the index of the first food with over four letters
console.log(longFoodIndex); 
// expected output: 0
