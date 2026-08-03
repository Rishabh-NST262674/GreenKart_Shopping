import * as xlsx from 'xlsx';

export class ExcelHelper {
  static readSheet(filePath: string, sheetName: string) {
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
      throw new Error(`Sheet '${sheetName}' not found in ${filePath}`);
    }
    return xlsx.utils.sheet_to_json(sheet, { defval: '' });
  }

  static readAllSheets(filePath: string) {
    const workbook = xlsx.readFile(filePath);
    return workbook.SheetNames.reduce<Record<string, any[]>>((acc, name) => {
      acc[name] = xlsx.utils.sheet_to_json(workbook.Sheets[name], { defval: '' });
      return acc;
    }, {});
  }
}
