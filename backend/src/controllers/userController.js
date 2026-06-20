import User from '../models/User.js';

export const createUser = async (req, res) => {
  try {
    const { firebaseUID, email, name } = req.body;

    if (!firebaseUID || !email || !name) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: firebaseUID, email, name',
      });
    }

    // Check if user already exists (e.g. retry sync or multiple logins)
    let user = await User.findOne({ firebaseUID });
    if (user) {
      return res.status(200).json({
        success: true,
        message: 'User already synchronized',
        user,
      });
    }

    user = new User({
      firebaseUID,
      email,
      name,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: 'User synchronized successfully',
      user,
    });
  } catch (error) {
    console.error('Error synchronizing user:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during user synchronization',
    });
  }
};
