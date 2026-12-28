const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUsersCollection } = require('../CONFIG/MONGODB.JS');

const JWT_SECRET = process.env.JWT_SECRET || 'ai-roadmappify-super-secret-key-2025';

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    if (password.length < 6)
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });

    const users = await getUsersCollection();

    const existingUser = await users.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = await users.insertOne({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      created_at: new Date(),
    });

    const userId = newUser._id;
    const token = jwt.sign({ id: userId, name, email: email.toLowerCase() }, JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({ token, user: { id: userId, name, email: email.toLowerCase() } });
  } catch (err) {
    console.error('Signup error:', err);
    if (err.message && err.message.includes('unique')) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required.' });

    const users = await getUsersCollection();
    const user = await users.findOne({ email: email.toLowerCase() });

    if (!user) return res.status(401).json({ error: 'Invalid email or password.' });

    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) return res.status(401).json({ error: 'Invalid email or password.' });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

exports.getMe = (req, res) => {
  res.json({ user: req.user });
};
