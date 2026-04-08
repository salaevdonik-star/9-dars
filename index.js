// 1-masala
// function myFunc(arr, R) {
//   let son1 = arr[0];
//   let son2 = arr[1];
//   let engKichikFarq = Math.abs(son1 + son2 - R);

//   for (let i = 0; i < arr.length - 1; i++) {
//     let yigindi = arr[i] + arr[i + 1];
//     let farq = Math.abs(yigindi - R);

//     if (farq < engKichikFarq) {
//       engKichikFarq = farq;
//       son1 = arr[i];
//       son2 = arr[i + 1];
//     }
//   }
//   return [son1, son2];
// }

// let massiv = [21, 43, 11, 3, 45, 4, 32, 54];
// let R = 35;

// let result = myFunc(massiv, R);

// console.log(result);

// 2-masala
// function myFunc(arr) {
//   let firstEven = null;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       firstEven = arr[i];
//       break;
//     }
//   }

//   if (firstEven !== null) {
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[j] % 2 === 0) {
//         arr[j] = arr[j] + firstEven;
//       }
//     }
//   }

//   return arr;
// }

// let myArr = [1, 4, 5, 2, 33, 1, 8, 22];
// let result = myFunc(myArr);

// console.log(result);

// 3-masala
// function task3(arr) {
//   let lastOdd = null;

//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 !== 0) {
//       lastOdd = arr[i];
//       break;
//     }
//   }

//   if (lastOdd === null) return arr;

//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 !== 0) {
//       result.push(arr[i] + lastOdd);
//     }
//   }

//   return result;
// }

// console.log(task3([2, 55, 2, 21, 44, 3]));

// 4-masala
// function task4(arr) {
//   let minIdx = 0;
//   let maxIdx = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) {
//       minIdx = i;
//     }
//     if (arr[i] > arr[maxIdx]) {
//       maxIdx = i;
//     }
//   }

//   let temp = arr[minIdx];
//   arr[minIdx] = arr[maxIdx];
//   arr[maxIdx] = temp;

//   return arr;
// }

// console.log(task4([23, 43, 12, 56, 64]));

// 5-masala
// function task5(arr) {
//   let minIdx = 0;
//   let maxIdx = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) minIdx = i;
//     if (arr[i] > arr[maxIdx]) maxIdx = i;
//   }

//   let start = Math.min(minIdx, maxIdx);
//   let end = Math.max(minIdx, maxIdx);

//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0;
//   }

//   return arr;
// }

// console.log(task5([2, 54, 4, 11, 1, 34, 11]));

// 6-masala
// function reverseMiddle(arr) {
//   let minIdx = 0,
//     maxIdx = 0;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) minIdx = i;
//     if (arr[i] > arr[maxIdx]) maxIdx = i;
//   }
//   let start = Math.min(minIdx, maxIdx);
//   let end = Math.max(minIdx, maxIdx);

//   while (start < end) {
//     let temp = arr[start];
//     arr[start] = arr[end];
//     arr[end] = temp;
//     start++;
//     end--;
//   }
//   return arr;
// }
// console.log(reverseMiddle([2, 54, 4, 11, 1, 34, 11]));

// 7-masala
// function removeNumber(arr, k) {
//   arr.splice(k, 1);
//   return arr;
// }
// console.log(removeNumber([54, 23, 65, 12], 1));

// 8-masala
// function removeDuplicate(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== arr[i + 1]) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }
// console.log(removeDuplicate([12, 43, 43, 23, 23, 54, 12, 23]));

// 9-masala
// function threeElements(arr) {
//   let counts = {};
//   for (let x of arr) {
//     counts[x] = (counts[x] || 0) + 1;
//   }

//   let result = [];
//   for (let key in counts) {
//     if (counts[key] >= 3) {
//       result.push(Number(key));
//     }
//   }
//   return result.sort((a, b) => a - b);
// }
// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

// 10-masala
// function arrayIndexSum(arr) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));
