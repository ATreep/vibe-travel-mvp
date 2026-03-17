const express = require('express');
const router = express.Router();
const Favorite = require('../models/Favorite');
const TravelExperience = require('../models/TravelExperience');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { experienceId } = req.body;
    const userId = req.user.userId;

    if (!experienceId) {
      return res.status(400).json({
        code: 400,
        message: 'experienceId不能为空',
        data: null
      });
    }

    const experience = await TravelExperience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({
        code: 404,
        message: '旅行体验不存在',
        data: null
      });
    }

    const existingFav = await Favorite.findByUserAndExperience(userId, experienceId);
    if (existingFav) {
      return res.status(400).json({
        code: 400,
        message: '已收藏该体验',
        data: null
      });
    }

    const favorite = await Favorite.create({ userId, travelExperienceId: experienceId });
    await TravelExperience.updateFavoriteCount(experienceId, 1);

    res.json({
      code: 200,
      message: '收藏成功',
      data: {
        favoriteId: favorite.id,
        userId: favorite.user_id,
        experienceId: favorite.travel_experience_id,
        createdAt: favorite.created_at
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null
    });
  }
});

router.delete('/:experienceId', authMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);
    const userId = req.user.userId;

    const fav = await Favorite.findByUserAndExperience(userId, experienceId);
    if (!fav) {
      return res.status(404).json({
        code: 404,
        message: '收藏记录不存在',
        data: null
      });
    }

    await Favorite.delete(userId, experienceId);
    await TravelExperience.updateFavoriteCount(experienceId, -1);

    res.json({
      code: 200,
      message: '取消收藏成功',
      data: null
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null
    });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const userId = req.user.userId;

    const list = await Favorite.findByUserId(userId, page, pageSize);
    const total = await Favorite.countByUserId(userId);

    const formattedList = list.map(item => ({
      favoriteId: item.id,
      experienceId: item.travel_experience_id,
      title: item.title,
      subtitle: item.subtitle,
      location: item.location,
      coverImage: item.cover_image,
      experienceType: {
        typeId: item.experience_type_id,
        typeName: item.experience_type_name
      },
      visualStyle: {
        styleId: item.visual_style_id,
        styleName: item.visual_style_name
      },
      nicheLevel: {
        levelId: item.niche_level_id,
        levelName: item.niche_level_name
      },
      viewCount: item.view_count,
      favoriteCount: item.favorite_count,
      favoritedAt: item.created_at
    }));

    res.json({
      code: 200,
      message: 'success',
      data: {
        total,
        page,
        pageSize,
        list: formattedList
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null
    });
  }
});

module.exports = router;
