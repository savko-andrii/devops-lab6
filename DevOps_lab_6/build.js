// Проста "збірка": створює папку dist з файлами, які потім збережемо як артефакт
const fs = require('fs');

fs.mkdirSync('dist', { recursive: true });
fs.copyFileSync('src/math.js', 'dist/math.js');
fs.writeFileSync('dist/result.txt', 'build ok\n');

console.log('Збірку завершено: dist/math.js, dist/result.txt');
