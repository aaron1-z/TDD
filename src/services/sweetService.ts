import { Sweet } from '../models/Sweet';
import { Sweet, CreateSweetDTO, UpdateSweetDTO, SearchSweetDTO } from '../models/Sweet';

export class SweetService {
  async createSweet(sweetData: CreateSweetDTO): Promise<Sweet> {
    const { name, category, price, quantity = 0 } = sweetData;

    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
    });

    return this.mapSweetToDTO(sweet);
  }

  async getAllSweets(): Promise<Sweet[]> {
    const sweets = await Sweet.find().sort({ name: 1 });
    return sweets.map(sweet => this.mapSweetToDTO(sweet));
  }

  async searchSweets(searchParams: SearchSweetDTO): Promise<Sweet[]> {
    const query: any = {};

    if (searchParams.name) {
      query.name = { $regex: searchParams.name, $options: 'i' };
    }

    if (searchParams.category) {
      query.category = { $regex: searchParams.category, $options: 'i' };
    }

    if (searchParams.minPrice !== undefined || searchParams.maxPrice !== undefined) {
      query.price = {};
      if (searchParams.minPrice !== undefined) {
        query.price.$gte = searchParams.minPrice;
      }
      if (searchParams.maxPrice !== undefined) {
        query.price.$lte = searchParams.maxPrice;
      }
    }

    const sweets = await Sweet.find(query).sort({ name: 1 });
    return sweets.map(sweet => this.mapSweetToDTO(sweet));
  }

  async getSweetById(id: string): Promise<Sweet | null> {
    const sweet = await Sweet.findById(id);
    return sweet ? this.mapSweetToDTO(sweet) : null;
  }

  async updateSweet(id: string, updateData: UpdateSweetDTO): Promise<Sweet | null> {
    const sweet = await Sweet.findByIdAndUpdate(
      id,
      { ...updateData, updated_at: new Date() },
      { new: true, runValidators: true }
    );

    return sweet ? this.mapSweetToDTO(sweet) : null;
  }

  async deleteSweet(id: string): Promise<boolean> {
    const result = await Sweet.findByIdAndDelete(id);
    return result !== null;
  }

  async purchaseSweet(id: string, quantity: number): Promise<Sweet | null> {
    const sweet = await Sweet.findById(id);
    if (!sweet) {
      throw new Error('Sweet not found');
    }

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity in stock');
    }

    const newQuantity = sweet.quantity - quantity;
    const updatedSweet = await Sweet.findByIdAndUpdate(
      id,
      { quantity: newQuantity, updated_at: new Date() },
      { new: true }
    );

    return updatedSweet ? this.mapSweetToDTO(updatedSweet) : null;
  }

  async restockSweet(id: string, quantity: number): Promise<Sweet | null> {
    const sweet = await Sweet.findById(id);
    if (!sweet) {
      throw new Error('Sweet not found');
    }

    const newQuantity = sweet.quantity + quantity;
    const updatedSweet = await Sweet.findByIdAndUpdate(
      id,
      { quantity: newQuantity, updated_at: new Date() },
      { new: true }
    );

    return updatedSweet ? this.mapSweetToDTO(updatedSweet) : null;
  }

  private mapSweetToDTO(sweet: any): Sweet {
    const sweetObj = sweet.toObject ? sweet.toObject() : sweet;
    return {
      id: sweetObj._id?.toString() || sweetObj.id,
      _id: sweetObj._id?.toString(),
      name: sweetObj.name,
      category: sweetObj.category,
      price: sweetObj.price,
      quantity: sweetObj.quantity,
      created_at: sweetObj.created_at,
      updated_at: sweetObj.updated_at,
    };
  }
}
