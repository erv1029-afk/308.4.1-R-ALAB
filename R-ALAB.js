// Part 1: Refactoring Old Code

// let csv =
//   "Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n" +
//   "1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n" +
//   "3,0.98,0.087,0.080\n" +
//   "4,1.47,0.116,0.108\n" +
//   "5,1.96,0.142,0.138\n" +
//   "6,2.45,0.166,0.158\n" +
//   "7,2.94,0.193,0.174\n" +
//   "8,3.43,0.204,0.192\n" +
//   "9,3.92,0.226,0.205\n" +
//   "10,4.41,0.238,0.232,";
// let currentcell = 0;
// let cells = [""];
// for (let i = 0; i < csv.length; i++) {
//   if (csv[i] === "\n" || i === csv.length - 1) {
//     console.log(`${cells[0]}, ${cells[1]}, ${cells[2]}, ${cells[3]}`);
//     currentcell = 0;
//     cells = [""];
//   } else if (csv[i] === ",") {
//     cells.push("");
//     currentcell++;
//   } else {
//     cells[currentcell] += csv[i];
//   }
// }

// Part 2: Expanding Functionality
let col = 0;

// [
//     ["ID", "Name", "Occupation", "Age"],
//     ["42", "Bruce", "Knight", "41"],
//     ["57", "Bob", "Fry Cook", "19"],
//     ["63", "Blaine", "Quiz Master", "58"],
//     ["98", "Bill", "Doctor’s Assistant", "26"]
// ]

let csv =
  "ID,Name,Occupation,Age\n" +
  "42,Bruce,Knight,41\n" +
  "57,Bob,Fry Cook,19\n" +
  "63,Blaine,Quiz Master,58\n" +
  "98,Bill,Doctor’s Assistant,26";
let currentcell = 0;
let table = [];
console.log(csv.split("\n"));
rows = csv.split("\n");
for (let row of rows) {
  console.log(row);
  let cells = row.split(",");
  table.push(cells);
}
console.log(table);
console.log(`table: ${table[1][0]}`);

// Part 3: Transforming Data

function transformRowsToObjects(dataArray) {
  if (!Array.isArray(dataArray) || dataArray.length < 2) {
    throw new Error("Input must be a 2D array with at least one header row and one data row.");
  }

  const headers = dataArray[0].map(header => header.toLowerCase());
  const resultObjects = [];

  for (let i = 1; i < dataArray.length; i++) {
    const row = dataArray[i];
    const rowObject = {};

    for (let j = 0; j < headers.length; j++) {
      rowObject[headers[j]] = row[j];
    }

    resultObjects.push(rowObject);
  }

  return resultObjects;
}
// Part 4: Sorting and Manipulating Data
// Original transformed array from Part 3
let people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "98", name: "Bill", occupation: "Doctor’s Assistant", age: "26" }
];

// 1️⃣ Remove the last element
people.pop();

// 2️⃣ Insert Barry at index 1
people.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });

// 3️⃣ Add Bilbo to the end
people.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });

// ✅ Resulting array
console.log("Updated People Array:", people);

let totalAge = 0;

for (let i = 0; i < people.length; i++) {
  totalAge += parseInt(people[i].age, 10); // Ensure age is treated as a number
}

const averageAge = totalAge / people.length;
console.log("Average Age:", averageAge);

// Part 5: Full Circle
function objectsToCSV(dataArray) {
  if (!Array.isArray(dataArray) || dataArray.length === 0) {
    return "";
  }

  const headers = Object.keys(dataArray[0]);
  const csvRows = [headers.join(",")];

  for (let obj of dataArray) {
    const row = headers.map(header => obj[header]);
    csvRows.push(row.join(","));
  }

  return csvRows.join("\n");
}