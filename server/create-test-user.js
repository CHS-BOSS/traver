const db = require('./database');
const bcrypt = require('bcryptjs');

const username = 'test';
const password = '123456';

console.log('=== 创建测试用户 ===');
console.log(`用户名: ${username}`);
console.log(`密码: ${password}\n`);

// 检查用户是否已存在
const existingUser = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
if (existingUser) {
  console.log('用户已存在，无需创建');
  db.close();
  process.exit(0);
}

// 创建用户
const hashedPassword = bcrypt.hashSync(password, 10);
const result = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, hashedPassword);

// 创建用户数据
db.prepare('INSERT INTO user_data (user_id, points) VALUES (?, 0)').run(result.lastInsertRowid);

console.log('✅ 测试用户创建成功！');
console.log(`用户ID: ${result.lastInsertRowid}`);

db.close();
