// // Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку. 

// console.log("task 1");


// const bankAccount = {
//     ownerName: "Kolya",
//     accountNumber: 10,
//     balance: 1000,

//     deposit(){
//       const sumaDepositu = Number(prompt("Введіть суму").trim());
//       const perevirka = confirm(`"ви точно хочите поставити ${sumaDepositu} на ваш рахунок?"`)
//       if(perevirka === true){
//         this.balance += sumaDepositu
//       }
//     },

//     withdraw(){
//      const semaDepositu = Number(prompt("Введіть суму").trim());
//      const perevirka = confirm(`"ви точно хочите поставити ${sumaDepositu} на ваш рахунок?"`)
//      if(perevirka === true){
//         this.balance += sumaDepositu
//      }
//     },
// }


// bankAccount.deposit()
// console.log(bankAccount.balance);

  
  

//   console.log("task 2");


//   const weather = {
//     temperature: 0,
//     humidity: 10,
//     windSpeed: "50km/h",

//     check(){
//     const question = Number(prompt("Введіть температуру"))
//         const result = question < this.temperature

//         if(result === true){
//        alert("температура нижче 0 градусів Цельсія")
//         } else {
//           alert("температура вища 0 градусів Цельсія")
//         }
//     },

    



//   }
 
//   weather.check()
  
  

  
  
//   console.log("task 3");



//   const user = {
//     name: "kolya",
//     email: "kolakusickij@gmail.com",
//     password: "wowkrytoi",


//     login(){
//      const asking = prompt("Введіть ел-пошту")
//      const finalAsking = prompt("Введіть пароль")
//      const finalResult = asking === this.email && finalAsking === this.password

//      if(finalResult === true){
//       alert("Вітаю, ви ввійшли")
//      } else{
//       alert("упс, ви не ввійшли")
//      }
//     }
//   }
  
//   user.login()



//   console.log("task 4");


//   const movie = {
//     title: "five night's at freddy's",
//     director: "Scot Cawton",
//     year: 2025,
//     rating: 10,

//     method(){
//       if (this.rating >= 8) {
//             alert("Рейтинг фільму більше 8");
//             return this.rating;
//         }
//         else if(this.rating < 8){
//             alert("Рейтинг фільму занадто низький");
//             return this.rating;
//         }
//     }
//   }

//   movie.method()
  
  






// const user1 = {
//   hobby: "football",
//   premium: true,
// };
// const { hobby, premium } = user1;
// console.log(hobby, premium);


// const user = {
//   name: "Kolya",
//   age: 14,
//   isStudent: true,
// };

// const { name, age, isStudent } = user;
// console.log(name, age, isStudent);


// const people = {
//   oleg: 20,
//   vitalik: 50,
//   vadim: 40,
//   andryy: 0,
// };

// const { oleg, vitalik, vadim, andry } = people;
// console.log(oleg, vitalik, vadim, andry);


// const workers = {
//   oleksandr: 12000,
//   lucas: 10000,
//   vladP: 13000,
//   maksim: 20000,
//   yaroslavK: 11500,
// };

// const { oleksandr, lucas, vladP, maksim, yaroslavK } = workers;
// console.log(oleksandr, lucas, vladP, maksim, yaroslavK);


// const products = [
//   { nameOfProduct: "Laptop", price: 1200, category: "electronics" },
//   { nameOfProduct: "Headphones", price: 80, category: "electronics" },
//   { nameOfProduct: "Chair", price: 150, category: "furniture" },
//   { nameOfProduct: "Mug", price: 12, category: "kitchen" },
// ];

// const [item1, item2, item3, item4] = products;
// console.log(item1);
// console.log(item2);
// console.log(item3);
// console.log(item4);



// const store = [
//   { productName: "Laptop", price: 1200, quantity: 3 },
//   { productName: "Headphones", price: 80, quantity: 10 },
//   { productName: "Mouse", price: 25, quantity: 50 },
//   { productName: "Keyboard", price: 45, quantity: 20 },
//   { productName: "Chair", price: 150, quantity: 5 },
//   { productName: "Mug", price: 12, quantity: 100 },
// ];

// const [obj1 = { productName, price, quantity }, obj2, obj3, obj4, obj5, obj6] =
//   store;
// console.log(obj1);
// console.log(obj2);
// console.log(obj3);
// console.log(obj4);
// console.log(obj5);
// console.log(obj6);


// 2. Напиши сценарій керування особистим кабінетом інтернет-банку. Є об'єкт account в якому необхідно реалізувати методи для роботи з балансом та історією транзакцій.
const Transaction = {
  DEPOSIT: "deposit",
  WITHDRAW: "withdraw",
};
const account = {
  balance: 0,


  transactions: [],
  id: 1,

  createTransaction(amount, type) {
    const transaction = {
      amount: amount,
      type: type,
      id: this.id,
    };
    this.id += 1;
    return transaction;
  },
  deposit(amount) {
    this.balance += amount;
    const transaction = this.createTransaction(amount,Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Зняття такої суми не можливо, недостатньо коштів");
      return;
    }
    else{
      this.balance -=amount;
      const transaction = this.createTransaction(amount,Transaction.WITHDRAW);
      this.transactions.push(transaction);
    }
  },
  getBalance() {
    return this.balance;
  },
  /*
   * Метод шукає і повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
    for (let i = 0; i < this.transactions.length; i++) {
      if (this.transactions[i].id === id) {
        return this.transactions[i];
      }
      else{
        return `Транзкації #${id} не існує`;
      }
      }
    }
,
  /*

   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */
  getTransactionTotal(type) {
    let total = 0;
    for (let i = 0; i < this.transactions.length; i += 1) {
      if (this.transactions[i].type === type) {
        total += this.transactions[i].amount;
      }
    }
    return total;
  },
};

account.deposit(15200);
account.deposit(15200);
account.withdraw(1500);
account.withdraw(1500);
console.log(account.getBalance());
console.log(account.getTransactionDetails(5));
console.log(account.getTransactionTotal(Transaction.DEPOSIT));
console.log(account.getTransactionTotal(Transaction.WITHDRAW));
