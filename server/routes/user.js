const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../database');

const JWT_SECRET = process.env.JWT_SECRET || 'redtour_secret_key_2024';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: '未提供认证令牌' });
  }
  
  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: '无效的认证令牌' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: '认证令牌已过期或无效' });
  }
};

router.get('/data', authMiddleware, (req, res) => {
  try {
    const userData = db.prepare(`
      SELECT ud.*, u.username 
      FROM user_data ud 
      JOIN users u ON ud.user_id = u.id 
      WHERE ud.user_id = ?
    `).get(req.userId);
    
    if (!userData) {
      return res.status(404).json({ error: '用户数据不存在' });
    }
    
    res.json({
      name: userData.username,
      points: userData.points || 0,
      currentRoute: userData.current_route,
      selectedCharacter: userData.selected_character,
      currentLocationIndex: userData.current_location_index || 0,
      completedRoutes: JSON.parse(userData.completed_routes || '[]'),
      medals: JSON.parse(userData.medals || '[]')
    });
  } catch (error) {
    console.error('获取用户数据错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

router.put('/data', authMiddleware, (req, res) => {
  try {
    const { points, currentRoute, selectedCharacter, currentLocationIndex, completedRoutes, medals } = req.body;
    
    db.prepare(`
      UPDATE user_data SET
        points = COALESCE(?, points),
        current_route = COALESCE(?, current_route),
        selected_character = COALESCE(?, selected_character),
        current_location_index = COALESCE(?, current_location_index),
        completed_routes = COALESCE(?, completed_routes),
        medals = COALESCE(?, medals)
      WHERE user_id = ?
    `).run(
      points,
      currentRoute,
      selectedCharacter,
      currentLocationIndex,
      completedRoutes ? JSON.stringify(completedRoutes) : null,
      medals ? JSON.stringify(medals) : null,
      req.userId
    );
    
    res.json({ message: '数据更新成功' });
  } catch (error) {
    console.error('更新用户数据错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

router.post('/points/add', authMiddleware, (req, res) => {
  try {
    const { amount } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: '积分数量无效' });
    }
    
    db.prepare('UPDATE user_data SET points = points + ? WHERE user_id = ?').run(amount, req.userId);
    
    const userData = db.prepare('SELECT points FROM user_data WHERE user_id = ?').get(req.userId);
    
    res.json({ 
      message: '积分添加成功',
      points: userData.points
    });
  } catch (error) {
    console.error('添加积分错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

module.exports = router;
