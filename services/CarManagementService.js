import { CarRepository } from '@/repositories/CarRepository';

export class CarManagementService {
  static async fetchAllCars() {
    return CarRepository.getAllCars();
  }

  static async uploadBulkCars(cars) {
    if (!cars || !Array.isArray(cars) || cars.length === 0) {
      throw new Error('No valid car data provided');
    }
    const result = await CarRepository.insertCarsBulk(cars);
    return result.insertedCount;
  }

  static async deleteCar(id) {
    if (!id) {
      throw new Error('Car ID is required');
    }
    const result = await CarRepository.deleteCarById(id);
    if (result.deletedCount === 0) {
      throw new Error('Car not found');
    }
    return true;
  }
}
