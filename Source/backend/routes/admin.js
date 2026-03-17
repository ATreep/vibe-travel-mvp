const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const User = require('../models/User');
const TravelExperience = require('../models/TravelExperience');
const Image = require('../models/Image');
const Video = require('../models/Video');
const Comment = require('../models/Comment');
const Favorite = require('../models/Favorite');
const { comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        code: 400,
        message: '用户名和密码不能为空',
        data: null
      });
    }

    const admin = await Admin.findByUsername(username);
    if (!admin) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      });
    }

    const isPasswordValid = await comparePassword(password, admin.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        code: 401,
        message: '用户名或密码错误',
        data: null
      });
    }

    await Admin.updateLastLogin(admin.id);

    const token = generateToken({ adminId: admin.id, username: admin.username, isAdmin: true });

    res.json({
      code: 200,
      message: '登录成功',
      data: {
        adminId: admin.id,
        username: admin.username,
        realName: admin.real_name,
        token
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

router.get('/experiences', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const filters = {
      experienceTypeId: req.query.experienceTypeId ? parseInt(req.query.experienceTypeId) : null,
      keyword: req.query.keyword || null
    };

    const list = await TravelExperience.findAll(page, pageSize, filters);
    const total = await TravelExperience.count(filters);

    const formattedList = list.map(item => ({
      experienceId: item.id,
      title: item.title,
      subtitle: item.subtitle,
      location: item.location,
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
      createdAt: item.created_at,
      updatedAt: item.updated_at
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

router.post('/experiences', authMiddleware, async (req, res) => {
  try {
    const { title, subtitle, description, location, experienceTypeId, visualStyleId, nicheLevelId, images, videos } = req.body;

    if (!title) {
      return res.status(400).json({
        code: 400,
        message: '标题不能为空',
        data: null
      });
    }

    const experience = await TravelExperience.create({
      title,
      subtitle,
      description,
      location,
      experienceTypeId,
      visualStyleId,
      nicheLevelId
    });

    if (images && images.length > 0) {
      await Image.bulkCreate(images, experience.id);
    }

    if (videos && videos.length > 0) {
      await Video.bulkCreate(videos, experience.id);
    }

    res.json({
      code: 200,
      message: '创建成功',
      data: {
        experienceId: experience.id,
        title: experience.title,
        subtitle: experience.subtitle,
        description: experience.description,
        location: experience.location,
        experienceTypeId: experience.experience_type_id,
        visualStyleId: experience.visual_style_id,
        nicheLevelId: experience.niche_level_id,
        createdAt: experience.created_at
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

router.put('/experiences/:experienceId', authMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);
    const { title, subtitle, description, location, experienceTypeId, visualStyleId, nicheLevelId, images, videos } = req.body;

    const experience = await TravelExperience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({
        code: 404,
        message: '旅行体验不存在',
        data: null
      });
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (subtitle !== undefined) updateData.subtitle = subtitle;
    if (description !== undefined) updateData.description = description;
    if (location !== undefined) updateData.location = location;
    if (experienceTypeId !== undefined) updateData.experienceTypeId = experienceTypeId;
    if (visualStyleId !== undefined) updateData.visualStyleId = visualStyleId;
    if (nicheLevelId !== undefined) updateData.nicheLevelId = nicheLevelId;

    await TravelExperience.update(experienceId, updateData);

    if (images !== undefined) {
      await Image.deleteByExperienceId(experienceId);
      if (images.length > 0) {
        await Image.bulkCreate(images, experienceId);
      }
    }

    if (videos !== undefined) {
      await Video.deleteByExperienceId(experienceId);
      if (videos.length > 0) {
        await Video.bulkCreate(videos, experienceId);
      }
    }

    const updatedExperience = await TravelExperience.findById(experienceId);

    res.json({
      code: 200,
      message: '更新成功',
      data: {
        experienceId: updatedExperience.id,
        title: updatedExperience.title,
        subtitle: updatedExperience.subtitle,
        description: updatedExperience.description,
        location: updatedExperience.location,
        updatedAt: updatedExperience.updated_at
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

router.delete('/experiences/:experienceId', authMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);

    const experience = await TravelExperience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({
        code: 404,
        message: '旅行体验不存在',
        data: null
      });
    }

    await TravelExperience.delete(experienceId);

    res.json({
      code: 200,
      message: '删除成功',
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

router.get('/users', authMiddleware, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    const keyword = req.query.keyword || null;

    const list = await User.findAll(page, pageSize, keyword);
    const total = await User.countAll(keyword);

    const formattedList = list.map(item => ({
      userId: item.id,
      account: item.phone_email,
      nickname: item.nickname,
      avatar: item.avatar,
      createdAt: item.created_at,
      lastLoginAt: item.last_login_at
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

router.get('/statistics', authMiddleware, async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalExperiences = await TravelExperience.count();
    const totalViews = await TravelExperience.getTotalViews();
    const totalFavorites = await Favorite.count();
    const totalComments = await Comment.count();
    const topExperiences = await TravelExperience.getTopExperiences(5);

    res.json({
      code: 200,
      message: 'success',
      data: {
        totalUsers,
        totalExperiences,
        totalViews,
        totalFavorites,
        totalComments,
        dailyActiveUsers: 0,
        topExperiences: topExperiences.map(item => ({
          experienceId: item.id,
          title: item.title,
          viewCount: item.view_count,
          favoriteCount: item.favorite_count
        }))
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
