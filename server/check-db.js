const db = require('./database');

console.log('=== 数据库结构 ===\n');

// 查询所有用户
console.log('--- 用户表 (users) ---');
const users = db.prepare('SELECT * FROM users').all();
console.log(JSON.stringify(users, null, 2));
console.log(`用户数量: ${users.length}\n`);

// 查询用户数据
console.log('--- 用户数据表 (user_data) ---');
const userData = db.prepare('SELECT * FROM user_data').all();
console.log(JSON.stringify(userData, null, 2));
console.log(`用户数据数量: ${userData.length}\n`);

// 查询路线
console.log('--- 路线表 (routes) ---');
const routes = db.prepare('SELECT id, title, completed_count FROM routes').all();
console.log(JSON.stringify(routes, null, 2));
console.log(`路线数量: ${routes.length}\n`);

db.close();
