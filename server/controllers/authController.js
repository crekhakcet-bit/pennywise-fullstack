const User = require('../models/User');
const Category = require('../models/Category');
const generateToken = require('../utils/generateToken');
const DEFAULT_CATEGORIES = require('../utils/defaultCategories');

const formatUserResponse = (user, includeToken = false) => {
  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    currency: user.currency,
    theme: user.theme,
    monthlyBudget: user.monthlyBudget,
    createdAt: user.createdAt,
  };
  if (includeToken) {
    payload.token = generateToken(user._id);
  }
  return payload;
};

/**
 * @desc    Register a new user and seed default categories
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, currency } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      return next(new Error('Please provide name, email, and password'));
    }

    if (password.length < 6) {
      res.status(400);
      return next(new Error('Password must be at least 6 characters'));
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      res.status(409);
      return next(new Error('An account with this email already exists'));
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      currency: currency || 'USD',
    });

    const userCategories = DEFAULT_CATEGORIES.map((cat) => ({
      ...cat,
      user: user._id,
    }));
    await Category.insertMany(userCategories);

    res.status(201).json({
      success: true,
      data: formatUserResponse(user, true),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate user & get JWT token
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      return next(new Error('Please provide email and password'));
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      return next(new Error('Invalid email or password'));
    }

    res.json({
      success: true,
      data: formatUserResponse(user, true),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
const getProfile = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: formatUserResponse(req.user, false),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile & preferences
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    const { name, email, currency, theme, monthlyBudget } = req.body;

    if (name !== undefined) user.name = name.trim();
    if (email !== undefined) {
      const normalized = email.toLowerCase().trim();
      if (normalized !== user.email) {
        const duplicate = await User.findOne({ email: normalized });
        if (duplicate) {
          res.status(409);
          return next(new Error('Email is already in use'));
        }
        user.email = normalized;
      }
    }
    if (currency !== undefined) user.currency = currency;
    if (theme !== undefined) user.theme = theme;
    if (monthlyBudget !== undefined) user.monthlyBudget = Number(monthlyBudget) || 0;

    const updatedUser = await user.save();

    res.json({
      success: true,
      data: formatUserResponse(updatedUser, false),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Change user password
 * @route   PUT /api/auth/password
 * @access  Private
 */
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      res.status(400);
      return next(new Error('Please provide current password and new password'));
    }

    if (newPassword.length < 6) {
      res.status(400);
      return next(new Error('New password must be at least 6 characters'));
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!user || !(await user.matchPassword(currentPassword))) {
      res.status(401);
      return next(new Error('Current password is incorrect'));
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  changePassword,
};
