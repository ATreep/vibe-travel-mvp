const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Admin = require('../models/Admin');
const { hashPassword, comparePassword } = require('../utils/password');
const { generateToken } = require('../utils/jwt');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/register', async (req, res) => {
  try {
    const { account, password, nickname } = req.body;

    if (!account || !password) {
      return res.status(400).json({
        code: 400,
        message: '账号和密码不能为空',
        data: null
      });
    }

    const existingUser = await User.findByPhoneEmail(account);
    if (existingUser) {
      return res.status(400).json({
        code: 400,
        message: '该账号已被注册',
        data: null
      });
    }

    const hashedPwd = await hashPassword(password);
    const user = await User.create({
      phoneEmail: account,
      password: hashedPwd,
      nickname: nickname || `用户${Date.now()}`
    });

    const token = generateToken({ userId: user.id, account: user.phone_email });

    res.json({
      code: 200,
      message: '注册成功',
      data: {
        userId: user.id,
        account: user.phone_email,
        nickname: user.nickname,
        avatar: user.avatar,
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

router.post('/login', async (req, res) => {
  try {
    const { account, password } = req.body;

    if (!account || !password) {
      return res.status(400).json({
        code: 400,
        message: '账号和密码不能为空',
        data: null
      });
    }

    let user = await User.findByPhoneEmail(account);
    let isAdmin = false;

    if (!user) {
      user = await Admin.findByUsername(account);
      if (user) {
        isAdmin = true;
      }
    }

    if (!user) {
      return res.status(401).json({
        code: 401,
        message: '账号或密码错误',
        data: null
      });
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        code: 401,
        message: '账号或密码错误',
        data: null
      });
    }

    if (isAdmin) {
      await Admin.updateLastLogin(user.id);
      const token = generateToken({ adminId: user.id, username: user.username, isAdmin: true });
      res.json({
        code: 200,
        message: '登录成功',
        data: {
          userId: user.id,
          account: user.username,
          nickname: user.real_name || '管理员',
          avatar: '',
          token,
          isAdmin: true
        }
      });
    } else {
      await User.updateLastLogin(user.id);
      const token = generateToken({ userId: user.id, account: user.phone_email });
      res.json({
        code: 200,
        message: '登录成功',
        data: {
          userId: user.id,
          account: user.phone_email,
          nickname: user.nickname,
          avatar: user.avatar,
          token
        }
      });
    }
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
