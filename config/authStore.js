import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const fallbackUsers = new Map();
let fallbackModeEnabled = false;

export const setFallbackAuthMode = (enabled) => {
  fallbackModeEnabled = enabled;
};

export const isFallbackAuthMode = () => fallbackModeEnabled;

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const toSafeUser = (user) => {
  if (!user) return null;
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
};

export const createFallbackUser = async ({ name, email, password }) => {
  const normalizedEmail = normalizeEmail(email);
  if (fallbackUsers.has(normalizedEmail)) {
    const error = new Error('Email already exists');
    error.code = 'EMAIL_EXISTS';
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = {
    _id: crypto.randomUUID(),
    name: String(name || '').trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: 'user',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  fallbackUsers.set(normalizedEmail, user);
  return user;
};

export const findFallbackUserByEmail = async (email) => {
  const normalizedEmail = normalizeEmail(email);
  const user = fallbackUsers.get(normalizedEmail);
  return user ? { ...user } : null;
};

export const findFallbackUserById = async (id) => {
  for (const user of fallbackUsers.values()) {
    if (user._id === id) {
      return { ...user };
    }
  }
  return null;
};

export const updateFallbackUser = async (id, updates) => {
  for (const [email, user] of fallbackUsers.entries()) {
    if (user._id === id) {
      const updatedUser = {
        ...user,
        ...updates,
        updatedAt: new Date(),
      };
      fallbackUsers.set(email, updatedUser);
      return updatedUser;
    }
  }
  return null;
};

export const serializeFallbackUser = (user) => toSafeUser(user);
