const express = require('express');
const router = express.Router();
const ExperienceType = require('../models/ExperienceType');
const VisualStyle = require('../models/VisualStyle');
const NicheLevel = require('../models/NicheLevel');

router.get('/experience-types', async (req, res) => {
  try {
    const list = await ExperienceType.findAll();
    res.json({
      code: 200,
      message: 'success',
      data: list.map(item => ({
        typeId: item.id,
        typeName: item.name,
        description: item.description,
        sortOrder: item.sort_order
      }))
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

router.get('/visual-styles', async (req, res) => {
  try {
    const list = await VisualStyle.findAll();
    res.json({
      code: 200,
      message: 'success',
      data: list.map(item => ({
        styleId: item.id,
        styleName: item.name,
        description: item.description,
        sortOrder: item.sort_order
      }))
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

router.get('/niche-levels', async (req, res) => {
  try {
    const list = await NicheLevel.findAll();
    res.json({
      code: 200,
      message: 'success',
      data: list.map(item => ({
        levelId: item.id,
        levelName: item.name,
        description: item.description,
        sortOrder: item.sort_order
      }))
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
