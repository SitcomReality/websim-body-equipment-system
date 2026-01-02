import { bodyStructure } from '../data/body-structure.js';
import { sampleItems } from '../data/sample-items.js';

export const characterState = {
  chunkiness: 5, // 1-10 scale
  body: bodyStructure,
  inventory: [...sampleItems],
  equipment: {} // bodyPartId -> [items]
};