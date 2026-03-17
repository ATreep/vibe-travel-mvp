const express = require('express');
const router = express.Router({ mergeParams: true });
const Comment = require('../models/Comment');
const TravelExperience = require('../models/TravelExperience');
const { authMiddleware, optionalAuthMiddleware } = require('../middleware/authMiddleware');

router.get('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;

    const list = await Comment.findByExperienceId(experienceId, page, pageSize);
    const total = await Comment.countByExperienceId(experienceId);

    const formattedList = list.map(item => ({
      commentId: item.id,
      userId: item.user_id,
      nickname: item.nickname,
      avatar: item.avatar,
      content: item.content,
      createdAt: item.created_at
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

router.post('/', authMiddleware, async (req, res) => {
  try {
    const experienceId = parseInt(req.params.experienceId);
    const { content } = req.body;
    const userId = req.user.userId;

    if (!content || !content.trim()) {
      return res.status(400).json({
        code: 400,
        message: '评论内容不能为空',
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

    const comment = await Comment.create({
      userId,
      travelExperienceId: experienceId,
      content: content.trim()
    });

    res.json({
      code: 200,
      message: '评论成功',
      data: {
        commentId: comment.id,
        userId: comment.user_id,
        experienceId: comment.travel_experience_id,
        content: comment.content,
        createdAt: comment.created_at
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
