/////////////////////homework////////////////////

// 1-masala
// let promise1= new Promise((resolve)=>{
//     setTimeout(() => (resolve("birinchi promise")), 3000);
// })
// let promise2= new Promise((resolve)=>{
//     setTimeout(() => (resolve("Ikkinchi promise")), 1000);
// })
// let promise3= new Promise((resolve)=>{
//     setTimeout(() => (resolve("Uchinchi promise")), 2000);
// })

// Promise.race([promise1,promise2,promise3])
// .then(result=>{
//     console.log(result);
// })

// 2-masala
// class Animal{
// constructor(name, age){
// this.name=name
// this.age=age
// }
// }
// class Dog extends Animal{
//     constructor(name, age, sound){
//         super(name, age)
//         this.sound=sound
//     }
// }
// class Cat extends Animal{
//     constructor(name, age, sound){
//         super(name, age)
//         this.sound=sound
//     }
// }
// class Cow extends Animal{
//     constructor(name, age, sound){
//         super(name, age)
//         this.sound=sound
//     }
// }
// const dog = new Dog("it", 3,"wof")
// const cat = new Cat("mushuk", 2,"meow")
// const cow = new Cow("sigir", 5,"mooo")
// console.log(cat);

// 3-masala
// class MyMath{
//     static qoshish(a,b){
//         return a+b
//     }
//     static ayirish(a,b){
//         return a-b
//     }
//     static kopaytirish(a,b){
//         return a*b
//     }
// }
// console.log(MyMath.qoshish(12,4));

// 4-masala
// class MyClass {
//   #balance=null
//   constructor(name, age, money) {
//     this.name = name;
//     this.age = age;
//     this.#balance = money;
//   }
//   getBalance() {
//     return this.#balance;
//   }
//   addMoney(amount) {
//     this.#balance += amount;
//     return this.#balance;
//   }
// }
// let obj = new MyClass("Inomjon", 21, 500);
// console.log(obj.addMoney(100));




