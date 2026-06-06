"use strict";

const account1 = {
  owner: "Dmitrii Fokeev",
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  pin: 1111,
    movementsDates: [
    "2024-11-18T21:31:17.178Z",
    "2024-12-23T07:42:02.383Z",
    "2025-01-28T09:15:04.904Z",
    "2025-04-01T10:17:24.185Z",
    "2025-05-08T14:11:59.604Z",
    "2026-06-03T17:01:17.194Z",
    "2026-06-04T23:36:17.929Z",
    "2026-06-05T10:51:36.790Z",
  ],
  currency: "UAH",
  locale: "uk-UA",
};

const account2 = {
  owner: "Anna Filimonova",
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  pin: 2222,
  movementsDates: [
    "2019-11-18T21:31:17.178Z",
    "2019-12-23T07:42:02.383Z",
    "2020-01-28T09:15:04.904Z",
    "2020-04-01T10:17:24.185Z",
    "2020-05-08T14:11:59.604Z",
    "2020-05-27T17:01:17.194Z",
    "2020-07-11T23:36:17.929Z",
    "2020-07-12T10:51:36.790Z",
  ],
  currency: "XER",
  locale: "pt-PT",
};

const account3 = {
  owner: "Polina Filimonova",
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  pin: 3333,
  movementsDates: [
    "2019-11-01T13:15:33.035Z",
    "2019-11-30T09:48:16.867Z",
    "2019-12-25T06:04:23.907Z",
    "2020-01-25T14:18:46.235Z",
    "2020-02-05T16:33:06.386Z",
    "2020-04-10T14:43:26.374Z",
    "2020-06-25T18:49:59.371Z",
    "2020-07-26T12:01:20.894Z",
  ],
  currency: "USD",
  locale: "en-US",
};

const account4 = {
  owner: "Stanislav Ivanchenko",
  movements: [430, 1000, 700, 50, 90],
  pin: 4444,
   movementsDates: [
    "2019-11-01T13:15:33.035Z",
    "2019-11-30T09:48:16.867Z",
    "2019-12-25T06:04:23.907Z",
    "2020-01-25T14:18:46.235Z",
    "2020-02-05T16:33:06.386Z",
  ],
  currency: "EUR",
  locale: "es-PE",
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector(".welcome");
const labelDate = document.querySelector(".date");
const labelBalance = document.querySelector(".balance__value");
const labelSumIn = document.querySelector(".summary__value--in");
const labelSumOut = document.querySelector(".summary__value--out");
const labelSumInterest = document.querySelector(".summary__value--interest");
const labelTimer = document.querySelector(".timer");

const containerApp = document.querySelector(".app");
const containerMovements = document.querySelector(".movements");

const btnLogin = document.querySelector(".login__btn");
const btnTransfer = document.querySelector(".form__btn--transfer");
const btnLoan = document.querySelector(".form__btn--loan");
const btnClose = document.querySelector(".form__btn--close");
const btnSort = document.querySelector(".btn--sort");

const inputLoginUsername = document.querySelector(".login__input--user");
const inputLoginPin = document.querySelector(".login__input--pin");
const inputTransferTo = document.querySelector(".form__input--to");
const inputTransferAmount = document.querySelector(".form__input--amount");
const inputLoanAmount = document.querySelector(".form__input--loan-amount");
const inputCloseUsername = document.querySelector(".form__input--user");
const inputClosePin = document.querySelector(".form__input--pin");
const deposit = document.querySelector(".movements__type--deposit");
const withdrawal = document.querySelector(".movements__type--withdrawal");


function formatMovementDate(date) {
  const calcDaysPassed = function(date1, date2) {
    return Math.round((date1 - date2) / (1000 * 60 * 60 * 24));
  }
    const daysPassed = calcDaysPassed(new Date(), date);
    console.log(daysPassed);

    if(daysPassed === 0) return "Today"
    if(daysPassed === 1) return "Yesterday"
    if(daysPassed <= 7) return `${daysPassed} days gone`


    const year = date.getFullYear();
    const mounth = `${date.getMonth() + 1}`.padStart(2, 0);
    const day = `${date.getDate()}`.padStart(2, 0);
    const hours = `${date.getHours()}`.padStart(2, 0);
    const minutes = `${date.getMinutes()}`.padStart(2, 0);
    return `${day}/${mounth}/${year}  ${hours}:${minutes}`
}



const backdrop = document.querySelector(".backdrop");

// переводы и все движенеи по счету
function displayMovements(acc, sort = false) {
  containerMovements.innerHTML = "";


  const movs = sort ? acc.movements.slice().sort((a, b) => a - b) : acc.movements;
  movs.forEach(function (value, i) {
      const type = value > 0 ? "deposit" : "withdrawal";
      const inf = type === "deposit" ? "Deposit" : "Withdrawal";
      const date = new Date(acc.movementsDates[i])
      const dispalayDate = formatMovementDate(date);

    const html = `
        <div class="movements__row">
          <div class="movements__type movements__type--${type}">
            ${i + 1} ${inf}
          </div>
          <div class="movements__date">${dispalayDate}</div>
          <div class="movements__value">${value} usd</div>
        </div>
        `;
    containerMovements.insertAdjacentHTML("afterbegin", html);
  });
}


// создание логинов из букв
function createLogin(accs) {
    accs.forEach(function (acc) {
    acc.logIn = acc.owner
      .toLowerCase()
      .split(" ")
      .map(function (val) {
        return val[0];
      })
      .join("");
})
}
createLogin(accounts);


// Пдсчет и вывод баланса
function sumOfMoney(acc) {
acc.balance = acc.movements.reduce(function(acc, val) {
    return acc + val
  })
  labelBalance.textContent = `${acc.balance} USD`
}


// Подсчет суммы внизу экрана
function calcDisplaySum(movements) {
  const incomes = movements.filter((mov) => mov > 0). reduce((acc, mov) => acc + mov, 0);
  console.log(incomes)
  labelSumIn.textContent = `${incomes} usd`

  const out = movements.filter((mov) => mov < 0).reduce((acc, mov) => acc + mov, 0);
  console.log(out);
  labelSumOut.textContent = `${Math.abs(out)} usd`

  labelSumInterest.textContent = `${incomes + out} usd`
}

function updateUi (acc) {
  displayMovements(acc);
  sumOfMoney(acc);
  calcDisplaySum(acc.movements)
}

// Регистрация в аккаунт и подтягивание данных на аккаунт

let currentAccount;
btnLogin.addEventListener("click", (e) => {
e.preventDefault();
 currentAccount = accounts.find(function (acc) {
  return acc.logIn === inputLoginUsername.value;
 });

 if (currentAccount && currentAccount.pin === Number(inputLoginPin.value)) {
  containerApp.style.opacity = 100;
  console.log('Pin ok');

  inputLoginPin.value = inputLoginUsername.value = "";
  const now = new Date();
  const year = now.getFullYear();
  const mounth = `${now.getMonth() + 1}`.padStart(2, 0);
  const date = `${now.getDate()}`.padStart(2, 0);
  const hours = `${now.getHours()}`.padStart(2, 0);
  const minutes = `${now.getMinutes()}`.padStart(2, 0);
  labelDate.textContent = `${date}/${mounth}/${year}  ${hours}:${minutes}`;
  updateUi(currentAccount)

   if (containerApp.style.opacity = 100) {
  backdrop.classList.add("is-hidden")
 }
 }


})

// Логика перевода
btnTransfer.addEventListener("click",  function (e){
  e.preventDefault();
  const reciveAcc = accounts.find(function (acc) {
    return acc.logIn === inputTransferTo.value;
  }) 
  const amount = Number(inputTransferAmount.value);
  if (reciveAcc && 
    amount > 0 
    && currentAccount.balance >= amount 
    && reciveAcc.logIn === currentAccount.logIn) {
      
currentAccount.movements.push(-amount)
  reciveAcc.movements.push(amount)

  currentAccount.movementsDates.push(new Date().toISOString());
  updateUi(currentAccount)
  inputTransferTo.value = inputTransferAmount.value = "";
  }
})

// delete account

btnClose.addEventListener("ckick", function(e) {
  e.preventDefault();
  if(inputCloseUsername.value === currentAccount.logIn && Number(inputClosePin.value) === currentAccount.pin) {
    const index = accounts.findIndex(function(acc) {
      return acc.logIn === currentAccount.logIn
    });
    accounts.splice(index, 1);
    containerApp.style.opacity = 0;
  }
  inputCloseUsername.value = inputClosePin.value = "";
});

// внесение денег
btnLoan.addEventListener("click", function(e) {
  e.preventDefault();
  const amount = Number(inputLoanAmount.value);
  if (amount > 0) {
    currentAccount.movements.push(amount);
    currentAccount.movementsDates.push(new Date().toISOString());
    updateUi(currentAccount);
  }
  inputLoanAmount.value = "";
})

const overalBalance = accounts.map((acc) => acc.movements).flat().reduce((acc, mov) => acc + mov, 0);

console.log(overalBalance);

let sorted = false
btnSort.addEventListener("click", (e) => {
e.preventDefault();

displayMovements(currentAccount, !sorted)
sorted = !sorted
});



