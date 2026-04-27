//1
console.log("hello".toUpperCase());
console.log("georgia".toUpperCase());
console.log("java".toUpperCase());

//2
console.log("HELLO".toLowerCase());
console.log("JAVA SCRIPT".toLowerCase());
console.log("CODE".toLowerCase());

//3
console.log("HelloWorld".slice(0, 5));
console.log("JavaScript".slice(4));
console.log("Frontend".slice(4, 7));

//4
console.log("banana".charAt(0));
console.log("apple".charAt(2));
console.log("coding".charAt(4));

//5
console.log("banana".indexOf("n"));
console.log("hello".indexOf("e"));
console.log("javascript".indexOf("a"));

//6
console.log("banana".lastIndexOf("a"));
console.log("hello hello".lastIndexOf("l"));
console.log("aaaa".lastIndexOf("a"));

//7
console.log("cat cat cat".replaceAll("cat", "dog"));
console.log("a a a a".replaceAll("a", "b"));
console.log("js js js".replaceAll("js", "ts"));
//9
let a1 = [1,2,3]; a1.push(4);
let a2 = [10,20]; a2.push(30);
let a3 = [5]; a3.push(6);

//10
let b1 = [1,2,3]; b1.pop();
let b2 = [5,6,7]; b2.pop();
let b3 = [9,8]; b3.pop();

//11
let c1 = [1,2,3]; c1.shift();
let c2 = [10,20,30]; c2.shift();
let c3 = [7,8,9]; c3.shift();

//12
let d1 = [2,3,4]; d1.unshift(1);
let d2 = [10,20]; d2.unshift(5);
let d3 = [9]; d3.unshift(0);

//13
let e1 = [1,2,3]; e1.reverse();
let e2 = [5,6,7]; e2.reverse();
let e3 = [10,20,30]; e3.reverse();

console.log(a1, a2, a3);
console.log(b1, b2, b3);
console.log(c1, c2, c3);
console.log(d1, d2, d3);
console.log(e1, e2, e3);

// 14
let s = "javascript";
let result14 = s.toUpperCase().slice(4);
console.log(result14);

// 15
let arr = [1,2,3,4];

arr.push(5);
arr.pop();
arr.shift();
arr.reverse();
console.log(arr);