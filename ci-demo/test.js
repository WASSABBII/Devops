const sum = require('./math.js');

if (sum(2, 3) === 5) {
  console.log('Тест пройден: 2 + 3 = 5');
} else {
  console.error('Тест провален!');
  process.exit(1);
}
