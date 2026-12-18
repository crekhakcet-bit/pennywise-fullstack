const Category = require('../models/Category');

/**
 * @desc    Get all categories for the authenticated user
 * @route   GET /api/categories
 * @access  Private
 */
const getCategories = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.type && ['income', 'expense'].includes(req.query.type)) {
      filter.type = req.query.type;
    }

    const categories = await Category.find(filter).sort({ isDefault: -1, name: 1 });
    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a custom category
 * @route   POST /api/categories
 * @access  Private
 */
const createCategory = async (req, res, next) => {
  try {
    const { name, type, color, icon } = req.body;

    if (!name || !type) {
      res.status(400);
      return next(new Error('Category name and type are required'));
    }

    if (!['income', 'expense'].includes(type)) {
      res.status(400);
      return next(new Error('Category type must be income or expense'));
    }

    const category = await Category.create({
      user: req.user._id,
      name: name.trim(),
      type,
      color: color || '#8b5cf6',
      icon: icon || 'Tag',
      isDefault: false,
    });

    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a category
 * @route   PUT /api/categories/:id
 * @access  Private
 */
const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
    if (!category) {
      res.status(404);
      return next(new Error('Category not found'));
    }

    const { name, type, color, icon } = req.body;
    if (name !== undefined) category.name = name.trim();
    if (type !== undefined && ['income', 'expense'].includes(type)) category.type = type;
    if (color !== undefined) category.color = color;
    if (icon !== undefined) category.icon = icon;

    const updated = await category.save();
    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a category
 * @route   DELETE /api/categories/:id
 * @access  Private
 */
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
    if (!category) {
      res.status(404);
      return next(new Error('Category not found'));
    }

    await category.deleteOne();
    res.json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
