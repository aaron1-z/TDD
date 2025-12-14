import { SweetService } from '../sweetService';
import { Sweet } from '../../models/SweetModel';

jest.mock('../../models/SweetModel', () => ({
  Sweet: {
    create: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn(),
  },
}));

describe('SweetService', () => {
  let sweetService: SweetService;

  beforeEach(() => {
    sweetService = new SweetService();
    jest.clearAllMocks();
  });

  describe('createSweet', () => {
    it('should create a new sweet', async () => {
      const sweetData = {
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      };

      const mockSweet = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
        created_at: new Date(),
        updated_at: new Date(),
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 5.99,
          quantity: 100,
          created_at: new Date(),
          updated_at: new Date(),
        }),
      };

      (Sweet.create as jest.Mock).mockResolvedValueOnce(mockSweet);

      const result = await sweetService.createSweet(sweetData);

      expect(result.name).toBe(sweetData.name);
      expect(result.category).toBe(sweetData.category);
      expect(result.price).toBe(sweetData.price);
      expect(result.quantity).toBe(sweetData.quantity);
    });
  });

  describe('getAllSweets', () => {
    it('should return all sweets', async () => {
      const mockSweets = [
        {
          _id: { toString: () => '507f1f77bcf86cd799439011' },
          name: 'Sweet 1',
          category: 'Category 1',
          price: 10,
          quantity: 50,
          toObject: () => ({
            _id: '507f1f77bcf86cd799439011',
            name: 'Sweet 1',
            category: 'Category 1',
            price: 10,
            quantity: 50,
          }),
        },
        {
          _id: { toString: () => '507f1f77bcf86cd799439012' },
          name: 'Sweet 2',
          category: 'Category 2',
          price: 20,
          quantity: 30,
          toObject: () => ({
            _id: '507f1f77bcf86cd799439012',
            name: 'Sweet 2',
            category: 'Category 2',
            price: 20,
            quantity: 30,
          }),
        },
      ];

      const mockQuery = {
        sort: jest.fn().mockResolvedValue(mockSweets),
      };
      (Sweet.find as jest.Mock).mockReturnValue(mockQuery);

      const result = await sweetService.getAllSweets();

      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Sweet 1');
    });
  });

  describe('searchSweets', () => {
    it('should search sweets by name', async () => {
      const searchParams = { name: 'chocolate' };
      const mockSweets = [
        {
          _id: { toString: () => '507f1f77bcf86cd799439011' },
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 10,
          quantity: 50,
          toObject: () => ({
            _id: '507f1f77bcf86cd799439011',
            name: 'Chocolate Bar',
            category: 'Chocolate',
            price: 10,
            quantity: 50,
          }),
        },
      ];

      const mockQuery = {
        sort: jest.fn().mockResolvedValue(mockSweets),
      };
      (Sweet.find as jest.Mock).mockReturnValue(mockQuery);

      const result = await sweetService.searchSweets(searchParams);

      expect(result).toHaveLength(1);
      expect(Sweet.find).toHaveBeenCalledWith({
        name: { $regex: 'chocolate', $options: 'i' },
      });
    });

    it('should search sweets by category', async () => {
      const searchParams = { category: 'candy' };
      const mockSweets = [
        {
          _id: { toString: () => '507f1f77bcf86cd799439011' },
          name: 'Candy 1',
          category: 'Candy',
          price: 10,
          quantity: 50,
          toObject: () => ({
            _id: '507f1f77bcf86cd799439011',
            name: 'Candy 1',
            category: 'Candy',
            price: 10,
            quantity: 50,
          }),
        },
      ];

      const mockQuery = {
        sort: jest.fn().mockResolvedValue(mockSweets),
      };
      (Sweet.find as jest.Mock).mockReturnValue(mockQuery);

      const result = await sweetService.searchSweets(searchParams);

      expect(result).toHaveLength(1);
    });

    it('should search sweets by price range', async () => {
      const searchParams = { minPrice: 5, maxPrice: 15 };
      const mockSweets = [
        {
          _id: { toString: () => '507f1f77bcf86cd799439011' },
          name: 'Sweet 1',
          category: 'Category 1',
          price: 10,
          quantity: 50,
          toObject: () => ({
            _id: '507f1f77bcf86cd799439011',
            name: 'Sweet 1',
            category: 'Category 1',
            price: 10,
            quantity: 50,
          }),
        },
      ];

      const mockQuery = {
        sort: jest.fn().mockResolvedValue(mockSweets),
      };
      (Sweet.find as jest.Mock).mockReturnValue(mockQuery);

      const result = await sweetService.searchSweets(searchParams);

      expect(result).toHaveLength(1);
    });
  });

  describe('updateSweet', () => {
    it('should update a sweet', async () => {
      const updateData = { price: 15.99 };
      const mockSweet = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 15.99,
        quantity: 100,
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 15.99,
          quantity: 100,
        }),
      };

      (Sweet.findByIdAndUpdate as jest.Mock).mockResolvedValueOnce(mockSweet);

      const result = await sweetService.updateSweet('507f1f77bcf86cd799439011', updateData);

      expect(result?.price).toBe(15.99);
    });
  });

  describe('deleteSweet', () => {
    it('should delete a sweet', async () => {
      const mockSweet = {
        _id: '507f1f77bcf86cd799439011',
      };

      (Sweet.findByIdAndDelete as jest.Mock).mockResolvedValueOnce(mockSweet);

      const result = await sweetService.deleteSweet('507f1f77bcf86cd799439011');

      expect(result).toBe(true);
    });

    it('should return false if sweet not found', async () => {
      (Sweet.findByIdAndDelete as jest.Mock).mockResolvedValueOnce(null);

      const result = await sweetService.deleteSweet('507f1f77bcf86cd799439011');

      expect(result).toBe(false);
    });
  });

  describe('purchaseSweet', () => {
    it('should decrease quantity when purchasing', async () => {
      const mockSweet = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 10,
        quantity: 100,
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 10,
          quantity: 100,
        }),
      };

      const updatedSweet = {
        ...mockSweet,
        quantity: 90,
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 10,
          quantity: 90,
        }),
      };

      (Sweet.findById as jest.Mock).mockResolvedValueOnce(mockSweet);
      (Sweet.findByIdAndUpdate as jest.Mock).mockResolvedValueOnce(updatedSweet);

      const result = await sweetService.purchaseSweet('507f1f77bcf86cd799439011', 10);

      expect(result?.quantity).toBe(90);
    });

    it('should throw error if insufficient quantity', async () => {
      const mockSweet = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 10,
        quantity: 5,
      };

      (Sweet.findById as jest.Mock).mockResolvedValueOnce(mockSweet);

      await expect(sweetService.purchaseSweet('507f1f77bcf86cd799439011', 10)).rejects.toThrow(
        'Insufficient quantity in stock'
      );
    });
  });

  describe('restockSweet', () => {
    it('should increase quantity when restocking', async () => {
      const mockSweet = {
        _id: { toString: () => '507f1f77bcf86cd799439011' },
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 10,
        quantity: 100,
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 10,
          quantity: 100,
        }),
      };

      const updatedSweet = {
        ...mockSweet,
        quantity: 150,
        toObject: () => ({
          _id: '507f1f77bcf86cd799439011',
          name: 'Chocolate Bar',
          category: 'Chocolate',
          price: 10,
          quantity: 150,
        }),
      };

      (Sweet.findById as jest.Mock).mockResolvedValueOnce(mockSweet);
      (Sweet.findByIdAndUpdate as jest.Mock).mockResolvedValueOnce(updatedSweet);

      const result = await sweetService.restockSweet('507f1f77bcf86cd799439011', 50);

      expect(result?.quantity).toBe(150);
    });
  });
});
