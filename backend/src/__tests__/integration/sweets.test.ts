import request from 'supertest';
import app from '../../index';
import mongoose from 'mongoose';
import { User } from '../../models/UserModel';
import { Sweet } from '../../models/SweetModel';
import { generateToken } from '../../utils/jwt';
import { initDatabase } from '../../config/initDb';

beforeAll(async () => {
  await initDatabase();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Sweets API', () => {
  let authToken: string;
  let adminToken: string;
  let userId: string;
  let adminId: string;

  beforeAll(async () => {
    // Create a regular user
    const user = await User.create({
      username: 'testuser',
      email: 'user@test.com',
      password: 'hashedpassword',
      role: 'user',
    });
    userId = user._id.toString();
    authToken = generateToken({ userId, email: 'user@test.com', role: 'user' });

    // Create an admin user
    const admin = await User.create({
      username: 'adminuser',
      email: 'admin@test.com',
      password: 'hashedpassword',
      role: 'admin',
    });
    adminId = admin._id.toString();
    adminToken = generateToken({ userId: adminId, email: 'admin@test.com', role: 'admin' });
  });

  beforeEach(async () => {
    await Sweet.deleteMany({});
  });

  describe('GET /api/sweets', () => {
    it('should get all sweets', async () => {
      // Insert test data
      await Sweet.create({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      });

      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('sweets');
      expect(response.body.sweets).toHaveLength(1);
    });

    it('should require authentication', async () => {
      await request(app)
        .get('/api/sweets')
        .expect(401);
    });
  });

  describe('POST /api/sweets', () => {
    it('should create a sweet as admin', async () => {
      const sweetData = {
        name: 'New Sweet',
        category: 'Candy',
        price: 3.99,
        quantity: 50,
      };

      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(sweetData)
        .expect(201);

      expect(response.body.sweet.name).toBe(sweetData.name);
      expect(response.body.sweet.price).toBe(sweetData.price);
    });

    it('should not allow non-admin to create sweet', async () => {
      const sweetData = {
        name: 'New Sweet',
        category: 'Candy',
        price: 3.99,
      };

      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${authToken}`)
        .send(sweetData)
        .expect(403);
    });
  });

  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase a sweet', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      });

      const response = await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 5 })
        .expect(200);

      expect(response.body.sweet.quantity).toBe(95);
    });

    it('should not allow purchase if insufficient quantity', async () => {
      const sweet = await Sweet.create({
        name: 'Limited Sweet',
        category: 'Candy',
        price: 2.99,
        quantity: 5,
      });

      await request(app)
        .post(`/api/sweets/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 10 })
        .expect(400);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
    it('should restock a sweet as admin', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 50,
      });

      const response = await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 50 })
        .expect(200);

      expect(response.body.sweet.quantity).toBe(100);
    });

    it('should not allow non-admin to restock', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 50,
      });

      await request(app)
        .post(`/api/sweets/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 50 })
        .expect(403);
    });
  });
});
