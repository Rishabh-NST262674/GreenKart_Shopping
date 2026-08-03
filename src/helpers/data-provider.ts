import path from 'path';
import { ExcelHelper } from './excel-helper';

const dataPath = path.resolve(__dirname, '../data/GreenKartTestData.xlsx');

export class DataProvider {
  static getProductData() {
    return ExcelHelper.readSheet(dataPath, 'Products');
  }

  static getPromoData() {
    return ExcelHelper.readSheet(dataPath, 'Promo');
  }

  static getCheckoutData() {
    return ExcelHelper.readSheet(dataPath, 'Checkout');
  }

  static getNegativeData() {
    return ExcelHelper.readSheet(dataPath, 'Negative');
  }
}
