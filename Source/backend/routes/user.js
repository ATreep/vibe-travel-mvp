const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/info', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({
        code: 404,
        message: '用户不存在',
        data: null
      });
    }

    res.json({
      code: 200,
      message: 'success',
      data: {
        userId: user.id,
        account: user.phone_email,
        nickname: user.nickname,
        avatar: user.avatar,
        createdAt: user.created_at,
        lastLoginAt: user.last_login_at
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

router.put('/info', authMiddleware, async (req, res) => {
  try {
    const { nickname, avatar } = req.body;
    const updateData = {};
    
    if (nickname !== undefined) updateData.nickname = nickname;
    if (avatar !== undefined) updateData.avatar = avatar;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        code: 400,
        message: '没有需要更新的字段',
        data: null
      });
    }

    await User.update(req.user.userId, updateData);
    const user = await User.findById(req.user.userId);

    res.json({
      code: 200,
      message: '更新成功',
      data: {
        userId: user.id,
        account: user.phone_email,
        nickname: user.nickname,
        avatar: user.avatar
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
