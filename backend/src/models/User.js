const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Simple in-memory database for development
let users = [];
let nextId = 1;

class User {
  static async create(userData) {
    const { name, email, password, role = 'team_member' } = userData;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    const user = {
      id: nextId.toString(),
      name,
      email,
      password: hashedPassword,
      role,
      avatar: null,
      isActive: true,
      lastLoginAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    users.push(user);
    nextId++;
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  static async findByEmail(email) {
    return users.find(user => user.email === email);
  }
  
  static async findById(id) {
    const user = users.find(user => user.id === id);
    if (!user) return null;
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  static async update(id, updateData) {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    const { password, ...otherData } = updateData;
    
    const updateFields = {
      ...otherData,
      updatedAt: new Date().toISOString()
    };
    
    if (password) {
      updateFields.password = await bcrypt.hash(password, 12);
    }
    
    users[userIndex] = { ...users[userIndex], ...updateFields };
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = users[userIndex];
    return userWithoutPassword;
  }
  
  static async delete(id) {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    return users.splice(userIndex, 1)[0];
  }
  
  static async validatePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
  
  static generateToken(user) {
    return jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role 
      },
      process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }
  
  static async verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production');
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
  
  static async updateLastLogin(id) {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    users[userIndex].lastLoginAt = new Date().toISOString();
    return users[userIndex];
  }
}

module.exports = User;






