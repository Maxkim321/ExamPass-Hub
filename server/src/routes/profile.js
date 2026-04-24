
const express = require('express');
const { User, Favorite, History, Download, Material } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/favorites', auth, async (req, res) => {
  try {
    const favorites = await Favorite.findAll({
      where: { userId: req.userId },
      include: [
        {
          model: Material,
          as: 'material',
          include: [
            { model: User, as: 'uploader', attributes: ['id', 'name'] },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    const materials = favorites.map(fav => ({
      id: fav.material.id,
      title: fav.material.title,
      school: fav.material.school,
      subject: fav.material.subject,
      fileType: fav.material.fileType,
      time: fav.createdAt,
    }));

    res.json({ materials });
  } catch (error) {
    console.error('获取收藏列表错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const histories = await History.findAll({
      where: { userId: req.userId },
      include: [
        {
          model: Material,
          as: 'material',
          include: [
            { model: User, as: 'uploader', attributes: ['id', 'name'] },
          ],
        },
      ],
      order: [['updatedAt', 'DESC']],
      distinct: true,
    });

    const uniqueMaterials = [];
    const seenIds = new Set();

    for (const history of histories) {
      if (!seenIds.has(history.materialId)) {
        seenIds.add(history.materialId);
        uniqueMaterials.push({
          id: history.material.id,
          title: history.material.title,
          school: history.material.school,
          subject: history.material.subject,
          fileType: history.material.fileType,
          time: history.updatedAt,
        });
      }
    }

    res.json({ materials: uniqueMaterials });
  } catch (error) {
    console.error('获取浏览记录错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/downloads', auth, async (req, res) => {
  try {
    const downloads = await Download.findAll({
      where: { userId: req.userId },
      include: [
        {
          model: Material,
          as: 'material',
          include: [
            { model: User, as: 'uploader', attributes: ['id', 'name'] },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
      distinct: true,
    });

    const uniqueMaterials = [];
    const seenIds = new Set();

    for (const download of downloads) {
      if (!seenIds.has(download.materialId)) {
        seenIds.add(download.materialId);
        uniqueMaterials.push({
          id: download.material.id,
          title: download.material.title,
          school: download.material.school,
          subject: download.material.subject,
          fileType: download.material.fileType,
          time: download.createdAt,
        });
      }
    }

    res.json({ materials: uniqueMaterials });
  } catch (error) {
    console.error('获取下载记录错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.delete('/favorites/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    await Favorite.destroy({
      where: { userId: req.userId, materialId: id },
    });

    res.json({ message: '已取消收藏' });
  } catch (error) {
    console.error('取消收藏错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router;

