// //Question-1 How do you create an empty array?
// let value=[];
// console.log(value);

// //Question-2 How do you create an array with 5 numbers?
// let value=[1,2,3,4,5];
// console.log(value);

// //Question-3 How do you create an array with strings?
// let value=["hi","bhaiya"];
// console.log(value);

// //Question-4 How do you create a mixed array with numbers and strings?
// let value=["hi",1,2,3,"bhaiya"];
// console.log(value);

// //Question-5 How do you create a 2D array (array of arrays)?
// let arr=[[1,2],[3,4]];
// console.log(arr[0][1]);

// //Question-6 How do you check if a variable is an array?
// let arr=[1,2,3];
// console.log(Array.isArray(arr));

// //Question-7 How do you find the length of an array?
// let arr=[1,2,3];
// console.log(arr.length);

// //Question-8 How do you access the first element?
// let arr=[1,2,3];
// console.log(arr[0]);

// //Question-9 How do you access the last element?
// let arr=[1,2,3];
// console.log(arr[arr.length-1]);

// //Question-10 How do you access the middle element?
// let arr=[1,2,3];
// if(arr.length%2==0)
// {
// console.log(arr[arr.length/2]);
// }
// else{
//     let value=(arr.length/2)-0.5;
//     console.log(arr[value])
// }

// //Quesion-11 How do you add an element at the end?
// let value=[1,2,3,4];
// value.push(5)
// console.log(value)

// //Question-12 How do you add an element at the beginning?
// value.unshift(0)
// console.log(value)

// //Question-13 How do you add multiple elements at the end?
// value.push(6,7,8)
// console.log(value)

// //Question-14 How do you add multiple elements at the beginning?
// value.unshift(-2,-1)
// console.log(value)

// //Question-15 How do you insert an element at a specific index?
// value.splice(2,0,987)
// console.log(value)

// //Question-16 How do you push one array into another?
// let arr_1=[3,4];
// let arr=[1,2,3,4];
// arr.splice(2,0,arr_1)
// console.log(arr)

// //Question-17 How do you append one array to another using concat()?
// let arr_1=[3,4];
// let arr=[1,2,5,6];
// console.log(arr+arr_1)

// //Question-18 How do you add a number to every element in an array?
// let arr=[1,2,3,4,5,6];
// let x=arr.map((item)=>item+1);
// console.log(x)

// //Question-19 How do you add a string to every element in a string array?
// let arr=["johri","start","fun"];
// let x=arr.map((item)=>item+"hi");
// console.log(x)

// //Question-20 How do you create a copy of an array?
// let arr=[1,2,3,4];
// let new_array=[...arr]
// console.log(new_array)

// //Question-21 How do you remove the last element?
// let value=[1,2,3,46,6];
// value.pop()
// console.log(value)

// //Question-22 How do you remove the first element?
// let value=[1,2,3,46,6];
// value.shift()
// console.log(value)

// //Question-23 How do you remove an element at a specific index?
// let value=[1,2,3,46,6];
// value.splice(1,1)
// console.log(value)

// //Question-24 How do you remove multiple elements from the end?
// let value=[1,2,3,46,6];
// value.splice(3,value.length-3)
// console.log(value)

// //Question-25 How do you remove multiple elements from the beginning?
// let value=[1,2,3,46,6];
// value.splice(0,value.length-3)
// console.log(value)

// //Question-26 How do you remove all elements from an array?
// let value=[1,2,3,4,5];
// value.splice(0,value.length)
// console.log(value)

// //Question-27 How do you remove duplicates from an array?
// let value=[1,2,3,4,75,3,2,4,5];
// let result=[]
// for(let i=0; i<value.length; i++)
// {
// if(!result.includes(value[i]))
// {
//   result.push(value[i])
// } 
// }
// console.log(result)

// //Question-28 How do you remove undefined elements?
// let arr = [1, undefined, 2, 3, undefined, 4];
// let result=arr.filter((item)=>item!=undefined)
// console.log(result)

// //Question-29 How do you remove null elements?
// let arr = [1, null , 2, 3, null , 4];
// let result=arr.filter((item)=>item!=null)
// console.log(result)

// //Question-30 How do you remove falsy values from an array?
// let arr = [1, false , 2, 3, false , 4];
// let result=arr.filter((item)=>item!=false)
// console.log(result)

// //Question-31 How do you find the index of a value?
// let arr = [1, false , 2, 3, false , 4];
// console.log(arr.indexOf(1))

// //Question-32 How do you check if an element exists?
// let arr = [1, false , 2, 3, false , 4];
// console.log(arr.includes(2))

// //Question-33 How do you find the last index of a value?
// let arr = [1, false , 2, 3, false , 4];
// console.log(arr.lastIndexOf(false))

// //Question-34 How do you find the first element that matches a condition?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.find((item)=>item===7)
// console.log(value)

// //  Question-35 How do you find the last element that matches a condition?
// let arr=[1,2,3,4,5,6,7,3,4,6,7];
// let value=arr.findLastIndex((item)=>item===7)
// console.log(value)

// //Question-36 How do you check if all elements satisfy a condition?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.every((item)=>item<8);
// console.log(value)

// // Question-37 How do you check if any element satisfies a condition?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.some((item)=>item<4);
// console.log(value)

// //Question-38 How do you access an element in a 2D array?
// let arr=[[1,2],[3,4]];
// console.log(arr[0][0])

//Question-39 How do you access elements in a nested array?
// let arr=[[1,2],[3,4]];
// console.log(arr[0][0])

// //Question-40 How do you get a subarray from an array?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.slice(1,5);
// console.log(value)

// //Question-41 How do you loop through an array using for?
// let arr=[1,2,3,4,5,6];
// for(let i=0; i<arr.length; i++)
// {
//     console.log(arr[i])
// }

// //Question-42 How do you loop using forEach()?
// let arr=[1,2,3,4,5,6];
// arr.forEach((item)=>console.log(item))

// //Question-43 How do you loop using for…of?
// let arr=[1,2,3,4,5,6];
// for(let key of arr)
// {
//     console.log(key)
// }

// //Question-44 How do you loop using for…in?
// let dict={'a':1,'b':2}
// for(let key in dict)
// {
//     console.log(key,dict[key])
// }

// //Question-45 How do you print each element of an array?
// let arr=[1,2,3,4,5,6];
// for(let i=0; i<arr.length; i++)
// {
//     console.log(arr[i])
// }

// //Question-46 How do you print the index and value together?
// let arr=[1,2,3,4,5,6];
// for(let i=0; i<arr.length; i++)
// {
//     console.log(i,arr[i])
// }

// //Question-47 How do you sum all elements using a loop?
// let arr=[1,2,3,4,5,6];
// let result=arr.reduce((acc,curr)=>acc+curr)
// console.log(result)

// //Question-48 How do you multiply all elements using a loop?
// let arr=[1,2,3,4,5,6];
// let fact=1;
// for(let i=0; i<arr.length; i++)
// {
// fact=fact*arr[i];
// }
// console.log(fact)

// //Question-49 How do you create a new array by doubling each element?
// let arr=[1,2,3,4,5,6];
// let new_Array=[];
// for(let key of arr)
// {
//     new_Array.push(key)
//     new_Array.push(key)
// }
// console.log(new_Array)

// //Question-50 How do you create a new array by converting numbers to strings?
// let num_arr=[1,2,3,4];
// let strings = num_arr.map(num => num.toString());
// console.log(strings)

// //Question-51 How do you join an array into a string?
// let arr=["this","is","a","boy"]
// let value=arr.join("_")
// console.log(value)

// //Question-52 How do you split a string into an array?
// let str="johri"
// let result=str.split('');
// console.log(result)

// //Question-53 How do you reverse an array?
// let arr=["this","is","a","boy"]
// console.log(arr.reverse())

// //Question-54 How do you sort an array of numbers ascending?
// let arr=[1,2,6,7,3,9];
// let value=arr.sort()
// console.log(value)

// //Question-55 How do you sort an array of numbers descending?
// console.log(arr.reverse())

// //Question-56 How do you sort an array of strings alphabetically?
// let arr=["this","is","a","johri"]
// console.log(arr.sort())

// //Question-57 How do you sort an array of strings in reverse?
// let arr=["this","is","a","boy"]
// console.log(arr.reverse())

// //Question-58 How do you copy an array using slice()?
// let arr=[1,2,3,4,5,6,7];
// let new_Array=arr.slice(0,arr.length)
// console.log(new_Array)

// //Question-59 How do you copy a portion of an array?
// let arr=[1,2,3,4,5,6,7];
// let new_Array=arr.slice(2,5);
// console.log(new_Array)

// //Question-60 How do you convert an array to a string with a custom separator
// let arr=["this","is","a","boy"]
// let value=arr.join("_")
// console.log(value)

// //Question-61 How do you filter out even numbers?
// let arr=[1,2,3,4,,5,6,7];
// let value=arr.filter((item)=>item%2==0)
// console.log(value)

// //Question-62 How do you filter out odd numbers?let arr=[1,2,3,4,,5,6,7];
// let arr=[1,2,3,4,,5,6,7];
// let value=arr.filter((item)=>item%2==1)
// console.log(value)

// //Question-63 How do you filter numbers greater than a value?
// let arr=[1,2,3,4,,5,6,7];
// let value=arr.filter((item)=>item>3)
// console.log(value)

// //Question-64 How do you filter numbers less than a value?
// let arr=[1,2,3,4,,5,6,7];
// let value=arr.filter((item)=>item<3)
// console.log(value)

// //Question-65 How do you filter strings containing a substring?
// const words = ["apple", "banana", "grape", "pineapple"];
// const result = words.filter(word => word.includes("apple"));
// console.log(result);

// //Question-66 How do you map each number to its square?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.map((item)=>item*item)
// console.log(value)

// //Questio-67 How do you map each number to its cube?
// let arr=[1,2,3,4,5,6,7];
// let value=arr.map((item)=>item*item*item)
// console.log(value)

// //Question-68 How do you map strings to uppercase?
// let arr=["this","is","a","johri"]
// let value=arr.map((item)=>item.toUpperCase())
// console.log(value)

// //Question-69 How do you map strings to lowercase?
// let arr=["this","is","a","JOHri"];
// let value=arr.map((item)=>item.toLowerCase())
// console.log(value)

// //Question-70 How do you create a new array with doubled values?
// let arr=[1,2,3,4,5,6,7,8]
// let value=arr.map((item)=>item*2)
// console.log(value)

// //Question-71 How do you sum all numbers using reduce()?
// let arr=[1,2,3,4,5,6];
// let result=arr.reduce((acc,curr)=>acc+curr)
// console.log(result)

// //Question-72 How do you multiply all numbers using reduce()?
// let arr=[1,2,3,4,5,6];
// let result=arr.reduce((acc,curr)=>acc*curr,1)
// console.log(result)

// //Question-73 How do you find the maximum number using reduce()?
// let arr=[1,2,3,4,5,6];
// let temp=0;
// let result=arr.reduce((acc,curr)=>
//     {
//         return curr>acc?curr:acc
//     }
// )
// console.log(result)

// //Question-74 How do you find the minimum number using reduce()?
// let arr=[1,2,3,4,5,6];
// let result=arr.reduce((acc,curr)=>
//     {
//         return curr<acc?curr:acc
//     }
// )
// console.log(result)

// //Question-75 How do you concatenate an array of strings using reduce()?
// let arr=["this","is","a","JOHri"]
// let value=arr.reduce((acc,curr)=> acc+curr)
// console.log(value)

// // Question-76 How do you count occurrences of a value using reduce()?
// let arr=[1,2,3,2,2,2,5,2,6,2,2];
// let temp=0;
// let result=arr.reduce((acc,curr)=>
//     {
//         return curr=== 2 ? acc+1:acc;
//     },0
// );
// console.log(result)

// //Question-77 How do you flatten a 2D array using reduce()?
// const arr = [[1, 2], [3, 4], [5, 6]];
// const flattened = arr.reduce((acc, current) => {
//   return acc.concat(current);
// }, []);
// console.log(flattened)

// //Question-78 How do you find the first positive number using reduce()?
// const numbers = [-3, -1, 0, 5, 8, -2];
// const value=numbers.reduce((acc,curr)=>{
//     if(acc!==undefined)return acc;
//     return  curr>0?curr:undefined;
// },undefined);
// console.log(value)

// //Question-79 How do you find the last negative number using reduce()?
// const numbers = [-3, -1, 0, 5, 8, -2,-3];
// const value=numbers.reduce((acc,curr)=>{
//     return  curr<0?curr:undefined;
// },0);
// console.log(value)

// //Question-80 How do you sum only even numbers using reduce()?
// let arr=[1,2,3,4,5,6,7,8,10];
// let result=arr.reduce((acc,curr)=>{
//  return curr%2==0?(acc+curr):acc; 
// },0)
// console.log(result)

// //Question-81 How do you check if an array is empty?
// let arr=[]
// if(arr.length==0)
// {
//     console.log("this arr ia empty")
// }

// //Question-82 How do you merge two arrays?
// let arr=[1,2,3,4];
// let arr1=[5,6,7,8]
// let result=[...arr,...arr1]
// console.log(result)

// //Question-83 How do you convert an array of numbers to strings?
// let arr=[1,2,3,4,5];
// let result=arr.map((item)=>item.toString())
// console.log(result)

// //Question-84 How do you convert an array of strings to numbers?
// let arr=['1','2','4','3'];
// let result=arr.map((item)=>parseInt(item))
// console.log(result) //or
// let result=arr.map(Number)
// console.log(result)

// //Question-85 How do you remove spaces from string elements in an array?
// const arr = ["  apple  ", "  banana ", " mango  "];
// const trimmedArr = arr.map(str => str.trim());
// console.log(trimmedArr);

// //Question-86 How do you pad numbers with leading zeros in an array?
// const numbers = [5, 23, 7, 123];
// const padded = numbers.map(num => num.toString().padStart(3, '0'));
// console.log(padded);

// //Question-87 How do you remove leading and trailing spaces in array strings?
// const fruits = ["  apple  ", " banana ", "  mango  "];
// const cleanedFruits = fruits.map(str => str.trim());
// console.log(cleanedFruits);

// //Question-88 How do you check the type of each element?
// const fruits = [1, " banana ", "  mango  "];
// const cleanedFruits = fruits.map(str => typeof(str));
// console.log(cleanedFruits);

// //Question-89 How do you convert a NodeList to an array?
// const nodeList = document.querySelectorAll('p');
// const arr = Array.from(nodeList);

// //Question-90 How do you check if two arrays are equal (shallow comparison)?
// const arr1 = [1, 2, 3];
// const arr2 = [1, 2, 3];
// const isEqual =arr1.length === arr2.length && arr1.every((value, index) => value === arr2[index]);
// console.log(isEqual)