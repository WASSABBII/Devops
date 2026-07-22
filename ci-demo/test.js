const sum = require('./math.js');

if (sum(2, 3) === 999) {
  console.log('Тест пройден');
} else {
  console.error('Тест провален: ожидалось 999, получено ' + sum(2, 3));
  process.exit(1);
}
