import { readCount } from './validation.mjs';

export function checkOrder(readStock, readQuantity) {
  try {
    const stock = readCount(readStock(), 0);
    if (stock === null) return { status: 'Invalid inventory data', remaining: null };

    const quantity = readCount(readQuantity(), 1);
    if (quantity === null) return { status: 'Invalid requested quantity', remaining: null };

    if (quantity > stock) return { status: 'Insufficient stock', remaining: null };
    return { status: 'Order can be fulfilled', remaining: stock - quantity };
  } catch {
    return { status: 'Invalid input', remaining: null };
  }
}
