import { FieldData } from '../types';

export async function loadField(id: string): Promise<FieldData> {
  // dynamic import for code splitting
  const data: FieldData = (await import(`../data/fields/${id}.json`)).default;
  return data;
}
