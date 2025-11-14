//pluralcode assingment questions
const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  }
};

const countries = [
  'Albania', 'Bolivia', 'Canada', 'Denmark', 'Ethiopia',
  'Finland', 'Germany', 'Hungary', 'Ireland', 'Japan', 'Kenya'
];
// answer 1 find the person with most skills
function findMostSkilledUser(usersObj) {
  let mostSkilled = null;
  let maxSkills = -1;
  for (const username in usersObj) {
    const count = usersObj[username].skills.length;
    if (count > maxSkills) {
      maxSkills = count;
      mostSkilled = username;
    }
  }
  return { username: mostSkilled, skillCount: maxSkills };
}
//answer 2 count logged in users and users with points >=50
function countLoggedInAndHighPoints(usersObj) {
  let loggedInCount = 0;
  let highPointsCount = 0;
  for (const username in usersObj) {
    const user = usersObj[username];
    if (user.isLoggedIn) loggedInCount++;
    if (typeof user.points === 'number' && user.points >= 50) highPointsCount++;
  }
  return { loggedInCount, highPointsCount };
}

//answer 3 sum of array items
function sumOfArrayItems(arr) {
  if (!Array.isArray(arr)) return 'Input must be an array.';
  if (arr.length === 0) return 0; 
  if (!arr.every(item => typeof item === 'number')) {
    return 'All items in the array must be numbers.';
  }
  return arr.reduce((acc, val) => acc + val, 0);
}
//answer 4 check if all items are of same data type
function checkSameDataType(arr) {
  if (!Array.isArray(arr)) return false;
  if (arr.length === 0) return true; // vacuously true
  const firstType = typeof arr[0];
  return arr.every(item => typeof item === firstType);
}
// answer 5 extract countries with 'land'
function getCountriesWithLand(countriesArr) {
  return countriesArr.filter(c => c.toLowerCase().includes('land'));
}
// answer 6 extract countries with 4 letters
function getFourLetterCountries(countriesArr) {
  return countriesArr.filter(c => c.length === 4);
}
// Displaying the results
console.log('--- Assignment results ---');

// Task 1
const mostSkilled = findMostSkilledUser(users);
console.log(`1) Most skilled: ${mostSkilled.username} (${mostSkilled.skillCount} skills)`);

// Task 2
const counts = countLoggedInAndHighPoints(users);
console.log(`2) Logged in users: ${counts.loggedInCount}`);
console.log(`   Users with points >= 50: ${counts.highPointsCount}`);

// Task 3 
console.log('3) sumOfArrayItems examples:');
console.log('   sumOfArrayItems([1,2,3,4]) ->', sumOfArrayItems([1, 2, 3, 4]));
console.log("   sumOfArrayItems([1,'2',3]) ->", sumOfArrayItems([1, '2', 3]));

// Task 4 
console.log('4) checkSameDataType examples:');
console.log('   checkSameDataType([1,2,3]) ->', checkSameDataType([1, 2, 3]));
console.log("   checkSameDataType([1,'2',3]) ->", checkSameDataType([1, '2', 3]));

// Task 5
console.log('5) Countries with "land":', getCountriesWithLand(countries));

// Task 6
console.log('6) Countries with 4 letters:', getFourLetterCountries(countries));

module.exports = {
  findMostSkilledUser,
  countLoggedInAndHighPoints,
  sumOfArrayItems,
  checkSameDataType,
  getCountriesWithLand,
  getFourLetterCountries
};
