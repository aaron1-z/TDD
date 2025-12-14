import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { SweetService } from '../services/sweetService';
import * as expressValidator from 'express-validator';
const { validationResult } = expressValidator;

const sweetService = new SweetService();

export const createSweet = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const sweet = await sweetService.createSweet(req.body);
    res.status(201).json({ message: 'Sweet created successfully', sweet });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const getAllSweets = async (req: AuthRequest, res: Response) => {
  try {
    const sweets = await sweetService.getAllSweets();
    res.json({ sweets });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const searchSweets = async (req: AuthRequest, res: Response) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const searchParams = {
      name: name as string,
      category: category as string,
      minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
    };

    const sweets = await sweetService.searchSweets(searchParams);
    res.json({ sweets });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateSweet = async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const id = req.params.id;
    const sweet = await sweetService.updateSweet(id, req.body);

    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json({ message: 'Sweet updated successfully', sweet });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteSweet = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;
    const deleted = await sweetService.deleteSweet(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json({ message: 'Sweet deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const purchaseSweet = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;
    const quantity = parseInt(req.body.quantity) || 1;

    const sweet = await sweetService.purchaseSweet(id, quantity);

    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json({ message: 'Purchase successful', sweet });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const restockSweet = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;
    const quantity = parseInt(req.body.quantity);

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }

    const sweet = await sweetService.restockSweet(id, quantity);

    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    res.json({ message: 'Restock successful', sweet });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
