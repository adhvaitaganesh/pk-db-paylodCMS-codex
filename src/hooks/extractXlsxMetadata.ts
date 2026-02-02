import type { BeforeChangeHook } from 'payload';
import XLSX from 'xlsx';

export const extractXlsxMetadata: BeforeChangeHook = ({ data, req }) => {
  const file = req.file;
  if (!file) return data;

  const isXlsx =
    file.mimetype ===
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    file.originalname?.toLowerCase().endsWith('.xlsx');

  if (isXlsx && file.buffer) {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    if (sheet) {
      const extractedMetadata = XLSX.utils.sheet_to_json(sheet);
      return {
        ...data,
        extractedMetadata,
      };
    }
  }

  return data;
};
