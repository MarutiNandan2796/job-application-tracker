// Mock storage for testing when MongoDB is not available
const crypto = require('crypto');

class MockStorage {
  constructor() {
    this.users = [];
  }

  generateId() {
    return crypto.randomBytes(12).toString('hex');
  }

  hashPassword(password) {
    // Simple hash for testing (not secure for production)
    return crypto.createHash('sha256').update(password + 'salt').digest('hex');
  }

  comparePasswords(inputPassword, hashedPassword) {
    return this.hashPassword(inputPassword) === hashedPassword;
  }

  createUser(userData) {
    // Check if user exists
    const existingUser = this.users.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const user = {
      _id: this.generateId(),
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: this.hashPassword(userData.password),
      role: 'user',
      preferences: {
        emailNotifications: true,
        reminderFrequency: 'daily'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.users.push(user);
    return user;
  }

  findUserByEmail(email) {
    return this.users.find(u => u.email === email.toLowerCase());
  }

  findUserById(id) {
    return this.users.find(u => u._id === id);
  }

  getUserWithoutPassword(user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

// Singleton instance
const mockStorage = new MockStorage();

module.exports = mockStorage;
