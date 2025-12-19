//////////////////////////// 1 задание //////////////////////

const values = [10, "20", null, undefined, true, "JS", 0, false];

const result = {};

for (let i = 0; i < values.length; i++) {
  let type = typeof values[i];

  if (result[type]) {
    result[type]++;
  } else {
    result[type] = 1;
  }
}

console.log(result);




///////////////////////// 2 задание ///////////////////////

const users = [
  { id: 1, name: "Aibek", age: 17 },
  { id: 2, name: "Dana", age: 22 },
  { id: 3, name: "Timur", age: 19 },
  { id: 4, name: "Alina", age: 16 },
];

const adults = []
const adultNames = []
const firstAdultTwenty = null

for (let i = 0; i < users.length; i++) {
    if (users[i].age > 18) {
        adults.push(users[i])
        adultNames.push(users[i].name)
    }
    if (firstAdultTwenty === null && users[i].age > 20){
        firstAdultTwenty = users[i]
    }
}

console.log(adults);
console.log(adultNames);
console.log(firstAdultTwenty);


