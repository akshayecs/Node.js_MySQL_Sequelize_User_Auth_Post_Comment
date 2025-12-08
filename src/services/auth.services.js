const db = require('../../models/index');
const bcrypt = require('bcrypt');
const { signToken } = require('../utils/jwt.util');

const SALT_ROUNDS = 10;

async function register({ name, email, password }) {
  const existing = await db.User.findOne({ where: { email } });
  if (existing) {
    const err = new Error('Email already registered');
    err.status = 400;
    throw err;
  }

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await db.User.create({ name, email, password: hashed });
  const token = signToken({ id: user.id, email: user.email });
  return { user: { id: user.id, name: user.name, email: user.email }, token };
}

async function login({ email, password }) {
  const user = await db.User.findOne({ where: { email } });
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const token = signToken({ id: user.id, email: user.email });
  return { user: { id: user.id, name: user.name, email: user.email }, token };
}

module.exports = { register, login };
