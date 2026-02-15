// 1
let favoriteMovies = ["The Shawshank Redemption", "Inception", "The Dark Knight", "Pulp Fiction", "Interstellar"];
console.log("Step 1 - Second movie:", favoriteMovies[1]);

// 2
let movies = new Array(5);
movies[0] = "War Dogs";
movies[1] = "Once Upon a Time in Hollywood";
movies[2] = "Dune";
movies[3] = "LaLaLand";
movies[4] = "Crazy Rich Asians";
console.log("Step 2 - First movie:", movies[0]);

// 3
movies = new Array(5);
movies[0] = "War Dogs";
movies[1] = "Once Upon a Time in Hollywood";
movies[2] = "Dune";
movies[3] = "LaLaLand";
movies[4] = "Crazy Rich Asians";
movies.splice(2, 0, "Inglorious Bastards"); // insert at index 2 (3rd position)
console.log("Step 3 - Length after adding at 3rd position:", movies.length);

// 4
movies = ["War Dogs", "Once Upon a Time in Hollywood", "Dune", "LaLaLand", "Crazy Rich Asians"];
delete movies[0];
console.log("Step 4 - After delete first:", movies);

// 5
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards",
];
console.log("Step 5 - for/in:");
for (let index in movies) {
  console.log(movies[index]);
}

// 6
console.log("Step 6 - for/of:");
for (let movie of movies) {
  console.log(movie);
}

// 7
console.log("Step 7 - for/of sorted:");
let sortedMovies = [...movies].sort();
for (let movie of sortedMovies) {
  console.log(movie);
}

// 8
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards",
];
let leastFavMovies = ["Marty Supreme", "Fantastic Four", "Suicide Squad"];

console.log("Movies I like:\n");
for (let movie of movies) {
  console.log(movie);
}
console.log("\nMovies I regret watching:\n");
for (let movie of leastFavMovies) {
  console.log(movie);
}

// 9
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards"
];
leastFavMovies = ["Marty Supreme", "Fantastic Four", "Suicide Squad"];
movies = movies.concat(leastFavMovies);
console.log("Step 9 - Reverse sorted:", movies.slice().sort().reverse());

// 10 
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards"
];
leastFavMovies = ["Marty Supreme", "Fantastic Four", "Suicide Squad"];
movies = movies.concat(leastFavMovies);
console.log("Step 10 - Last item:", movies.at(-1)); // or movies[movies.length - 1]

// 11
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards"
];
leastFavMovies = ["Marty Supreme", "Fantastic Four", "Suicide Squad"];
movies = movies.concat(leastFavMovies);
console.log("Step 11 - First item:", movies.at(0)); // or movies[0]

// 12
movies = [
  "War Dogs",
  "Once Upon a Time in Hollywood",
  "Dune",
  "LaLaLand",
  "Crazy Rich Asians",
  "Inglorious Bastards"
];
leastFavMovies = ["Marty Supreme", "Fantastic Four", "Suicide Squad"];
movies = movies.concat(leastFavMovies);

let dislikedIndices = [];
for (let i = 0; i < movies.length; i++) {
  if (leastFavMovies.includes(movies[i])) {
    dislikedIndices.push(i);
  }
}
console.log("Step 12 - Indices of disliked:", dislikedIndices);

let replacements = ["War Dogs", "Once Upon a Time in Hollywood", "Dune"];
dislikedIndices.forEach((idx, i) => {
  movies[idx] = replacements[i];
});
console.log("Step 12 - After replacing disliked:", movies);

// 13
movies = [
  ["War Dogs", 1],
  ["Once Upon a Time in Hollywood", 2],
  ["Dune", 3],
  ["LaLaLand", 4],
  ["Crazy Rich Asians", 5]
];
let namesOnly = movies.filter((item) => typeof item[0] === "string").map((item) => item[0]);
console.log("Step 13 - Movie names only:", namesOnly);

  // 14
let employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

let showEmployee = function (arr) {
  let result = "Employees:\n\n";
  for (let name of arr) {
    result += name.toUpperCase() + "\n";
  }
  return result;
};
console.log(showEmployee(employees));

// 15
function filterValues(arr) {
  return arr.filter((item) => item !== false && item !== null && item !== 0 && item !== "");
}
console.log("Step 15 - filterValues:", filterValues([58, "", "abcd", true, null, false, 0]));
// Expected: [58, "abcd", true]

// 16
function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Step 16 - Random item:", getRandomItem(numbers));

// 17
function getLargest(arr) {
  return Math.max(...arr);
}
console.log("Step 17 - Largest number:", getLargest([3, 7, 2, 9, 1, 5]));
