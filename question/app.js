// Q1 変数
let nickname = 'まひまひ';
let age = 24;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');
// Q2 配列
let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);
// Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card'
};
console.log(user.age);
// Q4 配列×オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorite: ['Card Game', 'Basket Ball', 'Programming']
  },
  {
    name: 'Bob',
    age: 33,
    favorite: ['Tinder', 'The Legend of Zelda']
  },
  {
    name: 'Michael',
    age: 22,
    favorite: ['Football', 'Smash Bros.']
  }
];
console.log(playerList[1].favorite[1]);
// Q5 四則演算
console.log((playerList[0].age + playerList[1].age + playerList[2].age) / playerList.length);
function sayHello() {
  console.log('Hello');
}
sayHello();

let sayWorld = function() {
  console.log('World');
};
sayWorld();
// Q7 メソッド
user.birthday = '2000-09-27';
user.sayHello = function() {
  console.log('Hello！');
};
user.sayHello();
// Q8 引数
let calc = {
  add: function(x, y) {
    console.log(x + y);
  },
  subtract: function(x, y) {
    console.log(x - y);
  },
  multiply: function(x, y) {
    console.log(x * y);
  },
  divide: function(x, y) {
    console.log(x / y);
  }
};
calc.add(3, 4);
calc.subtract(15, 5);
calc.multiply(7, 7);
calc.divide(20, 4);
// Q9 返り値
function remainder(x, y) {
  return x % y;
}
console.log('5 を 3 で割った余りは ' + remainder(5, 3) + ' です。');
// Q10 スコープ
// 変数xは関数fooのスコープの中で宣言されているため、関数の外からは参照できず、x is not definedというエラーになります。
// 応用編 Q1 標準組み込みオブジェクト
console.log(Math.floor(Math.random() * 10));
// 応用編 Q2 コールバック関数
setTimeout(function() {
  console.log('Hello World!');
}, 3000);
// 応用編 Q3 if
let num = 5;
if (num > 0) {
  console.log('num is greater than 0');
} else if (num < 0) {
  console.log('num is less than 0');
} else {
  console.log('num is 0');
}
// 応用編 Q4 for
let numbers = [];
for (let i = 0; i <= 99; i++) {
  numbers.push(i);
}
console.log(numbers);
// 応用編 Q5 for × if
let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) {
  if (typeof mixed[i] !== 'number') {
    console.log('not number');
  } else if (mixed[i] % 2 === 0) {
    console.log('even');
  } else {
    console.log('odd');
  }
}