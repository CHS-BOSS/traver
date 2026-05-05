const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  try {
    const routes = db.prepare('SELECT * FROM routes').all();
    
    const formattedRoutes = routes.map(route => ({
      id: route.id,
      title: route.title,
      color: route.color,
      coverImage: route.cover_image,
      totalDistance: route.total_distance,
      estimatedTime: route.estimated_time,
      locationCount: route.location_count,
      characterCount: route.character_count,
      difficulty: route.difficulty,
      description: route.description,
      locations: JSON.parse(route.locations || '[]'),
      characters: JSON.parse(route.characters || '[]'),
      completedCount: route.completed_count || 0
    }));
    
    res.json(formattedRoutes);
  } catch (error) {
    console.error('获取路线数据错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const route = db.prepare('SELECT * FROM routes WHERE id = ?').get(req.params.id);
    
    if (!route) {
      return res.status(404).json({ error: '路线不存在' });
    }
    
    res.json({
      id: route.id,
      title: route.title,
      color: route.color,
      coverImage: route.cover_image,
      totalDistance: route.total_distance,
      estimatedTime: route.estimated_time,
      locationCount: route.location_count,
      characterCount: route.character_count,
      difficulty: route.difficulty,
      description: route.description,
      locations: JSON.parse(route.locations || '[]'),
      characters: JSON.parse(route.characters || '[]'),
      completedCount: route.completed_count || 0
    });
  } catch (error) {
    console.error('获取路线详情错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

router.post('/:id/complete', (req, res) => {
  try {
    db.prepare('UPDATE routes SET completed_count = completed_count + 1 WHERE id = ?').run(req.params.id);
    
    res.json({ message: '完成人数已更新' });
  } catch (error) {
    console.error('更新完成人数错误:', error);
    res.status(500).json({ error: '服务器错误' });
  }
});

module.exports = router;
