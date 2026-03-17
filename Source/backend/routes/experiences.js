const express = require('express');
const router = express.Router();
const TravelExperience = require('../models/TravelExperience');
const Image = require('../models/Image');
const Video = require('../models/Video');
const Favorite = require('../models/Favorite');
const { optionalAuthMiddleware } = require('../middleware/authMiddleware');

router.get('/recommend', optionalAuthMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;

    const list = await TravelExperience.findAll(page, pageSize);
    const total = await TravelExperience.count();

    const userId = req.user?.userId;

    const formattedList = await Promise.all(list.map(async (item) => {
      let isFavorited = false;
      if (userId) {
        const fav = await Favorite.findByUserAndExperience(userId, item.id);
        isFavorited = !!fav;
      }

      return {
        experienceId: item.id,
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
        isFavorited
      };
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

router.get('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const filters = {
      experienceTypeId: req.query.experienceTypeId ? parseInt(req.query.experienceTypeId) : null,
      visualStyleId: req.query.visualStyleId ? parseInt(req.query.visualStyleId) : null,
      nicheLevelId: req.query.nicheLevelId ? parseInt(req.query.nicheLevelId) : null,
      keyword: req.query.keyword || null
    };

    const list = await TravelExperience.findAll(page, pageSize, filters);
    const total = await TravelExperience.count(filters);

    const userId = req.user?.userId;

    const formattedList = await Promise.all(list.map(async (item) => {
      let isFavorited = false;
      if (userId) {
        const fav = await Favorite.findByUserAndExperience(userId, item.id);
        isFavorited = !!fav;
      }

      return {
        experienceId: item.id,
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
        isFavorited
      };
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

router.get('/:experienceId', optionalAuthMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);

    const experience = await TravelExperience.findWithDetails(experienceId);
    if (!experience) {
      return res.status(404).json({
        code: 404,
        message: '旅行体验不存在',
        data: null
      });
    }

    await TravelExperience.incrementViewCount(experienceId);

    const images = await Image.findByExperienceId(experienceId);
    const videos = await Video.findByExperienceId(experienceId);

    const userId = req.user?.userId;
    let isFavorited = false;
    if (userId) {
      const fav = await Favorite.findByUserAndExperience(userId, experienceId);
      isFavorited = !!fav;
    }

    res.json({
      code: 200,
      message: 'success',
      data: {
        experienceId: experience.id,
        title: experience.title,
        subtitle: experience.subtitle,
        description: experience.description,
        location: experience.location,
        experienceType: {
          typeId: experience.experience_type_id,
          typeName: experience.experience_type_name,
          description: experience.experience_type_description
        },
        visualStyle: {
          styleId: experience.visual_style_id,
          styleName: experience.visual_style_name,
          description: experience.visual_style_description
        },
        nicheLevel: {
          levelId: experience.niche_level_id,
          levelName: experience.niche_level_name,
          description: experience.niche_level_description
        },
        images: images.map(img => ({
          imageId: img.id,
          imageUrl: img.url,
          imageOrder: img.sort_order,
          description: img.description
        })),
        videos: videos.map(vid => ({
          videoId: vid.id,
          videoUrl: vid.url,
          coverUrl: vid.cover_url,
          videoOrder: vid.sort_order,
          description: vid.description
        })),
        viewCount: experience.view_count + 1,
        favoriteCount: experience.favorite_count,
        createdAt: experience.created_at,
        updatedAt: experience.updated_at,
        isFavorited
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
