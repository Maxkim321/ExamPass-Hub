
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Op } = require('sequelize');
const { Material, User, Favorite, History, Download } = require('../models');
const auth = require('../middleware/auth');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('不支持的文件类型'));
    }
  },
});

router.get('/', async (req, res) => {
  try {
    const { search, school, major, grade, subject, page = 1, pageSize = 6 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(pageSize);
    const limit = parseInt(pageSize);

    const where = {};

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { school: { [Op.like]: `%${search}%` } },
        { major: { [Op.like]: `%${search}%` } },
        { subject: { [Op.like]: `%${search}%` } },
      ];
    }

    if (school) where.school = school;
    if (major) where.major = major;
    if (grade) where.grade = grade;
    if (subject) where.subject = subject;

    const { count, rows } = await Material.findAndCountAll({
      where,
      include: [
        { model: User, as: 'uploader', attributes: ['id', 'name'] },
      ],
      order: [['createdAt', 'DESC']],
      offset,
      limit,
    });

    const materials = rows.map(material => ({
      id: material.id,
      title: material.title,
      school: material.school,
      major: material.major,
      grade: material.grade,
      subject: material.subject,
      fileType: material.fileType,
      uploadTime: material.createdAt,
      downloads: material.downloads,
      uploader: material.uploader,
    }));

    res.json({
      materials,
      total: count,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
      totalPages: Math.ceil(count / limit),
    });
  } catch (error) {
    console.error('获取资料列表错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const material = await Material.findByPk(id, {
      include: [
        { model: User, as: 'uploader', attributes: ['id', 'name'] },
      ],
    });

    if (!material) {
      return res.status(404).json({ message: '资料不存在' });
    }

    if (req.userId) {
      try {
        await History.create({
          userId: req.userId,
          materialId: id,
        });
      } catch (e) {
        const existingHistory = await History.findOne({
          where: { userId: req.userId, materialId: id },
        });
        if (existingHistory) {
          existingHistory.changed('updatedAt', true);
          await existingHistory.save();
        }
      }
    }

    res.json({
      material: {
        id: material.id,
        title: material.title,
        school: material.school,
        major: material.major,
        grade: material.grade,
        subject: material.subject,
        fileType: material.fileType,
        uploadTime: material.createdAt,
        downloads: material.downloads,
        uploader: material.uploader,
      },
    });
  } catch (error) {
    console.error('获取资料详情错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, school, major, grade, subject } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: '请选择要上传的文件' });
    }

    const fileType = path.extname(req.file.originalname).toLowerCase().slice(1);

    const material = await Material.create({
      title,
      school,
      major,
      grade,
      subject,
      fileType,
      filePath: req.file.path,
      fileName: req.file.originalname,
      uploaderId: req.userId,
    });

    res.status(201).json({
      message: '上传成功',
      material: {
        id: material.id,
        title: material.title,
        school: material.school,
        major: material.major,
        grade: material.grade,
        subject: material.subject,
        fileType: material.fileType,
        uploadTime: material.createdAt,
        downloads: material.downloads,
      },
    });
  } catch (error) {
    console.error('上传资料错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/:id/download', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const material = await Material.findByPk(id);

    if (!material) {
      return res.status(404).json({ message: '资料不存在' });
    }

    if (!fs.existsSync(material.filePath)) {
      return res.status(404).json({ message: '文件不存在' });
    }

    material.downloads += 1;
    await material.save();

    try {
      await Download.create({
        userId: req.userId,
        materialId: id,
      });
    } catch (e) {
    }

    res.download(material.filePath, material.fileName);
  } catch (error) {
    console.error('下载资料错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.post('/:id/favorite', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const material = await Material.findByPk(id);

    if (!material) {
      return res.status(404).json({ message: '资料不存在' });
    }

    try {
      await Favorite.create({
        userId: req.userId,
        materialId: id,
      });
      res.json({ message: '收藏成功', isFavorited: true });
    } catch (error) {
      await Favorite.destroy({
        where: { userId: req.userId, materialId: id },
      });
      res.json({ message: '取消收藏', isFavorited: false });
    }
  } catch (error) {
    console.error('收藏操作错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

router.get('/:id/favorite/status', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const favorite = await Favorite.findOne({
      where: { userId: req.userId, materialId: id },
    });

    res.json({ isFavorited: !!favorite });
  } catch (error) {
    console.error('检查收藏状态错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router;

