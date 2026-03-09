import { Transaction } from '@/src/types/transaction.types';
import { API_BASE_URL } from '@/src/lib/constants';

export class InsufficientStockError extends Error {
    productNames: string[];

    constructor(message: string, productNames: string[] = []) {
        super(message);
        this.name = 'InsufficientStockError';
        this.productNames = productNames;
    }
}

export async function createTransaction(token: string): Promise<Transaction> {
    const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        if (response.status === 400 && errorData.error === 'INSUFFICIENT_STOCK') {
            const productNames = errorData.productNames || [];
            throw new InsufficientStockError(
                errorData.message || 'One or more items in your cart are out of stock',
                productNames
            );
        }

        throw new Error(errorData.message || 'Failed to create transaction');
    }

    return response.json();
}
