import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import seedData from '@/lib/seedData.json';

export class CarRepository {
  static async getDb() {
    const client = await clientPromise;
    return client.db('cardekho');
  }

  static async getCollection() {
    const db = await this.getDb();
    return db.collection('cars');
  }

  static async getAllCars() {
    const collection = await this.getCollection();
    return collection.find({}).toArray();
  }

  static async getAvailableCarsWithSeedFallback() {
    let cars = [];
    try {
      const collection = await this.getCollection();
      cars = await collection.find({}).toArray();
    } catch (dbErr) {
      console.warn("MongoDB connection failed in CarRepository. Using local JSON dataset.", dbErr.message);
    }

    if (cars.length === 0) {
      cars = seedData;
    }
    return cars;
  }

  static async insertCarsBulk(cars) {
    const collection = await this.getCollection();
    return collection.insertMany(cars);
  }

  static async deleteCarById(id) {
    if (!ObjectId.isValid(id)) {
      throw new Error('Invalid car ID');
    }
    const collection = await this.getCollection();
    return collection.deleteOne({ _id: new ObjectId(id) });
  }
}
