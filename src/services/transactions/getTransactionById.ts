import { Transaction } from '@/src/types/transaction.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function getTransactionById(
    tid: number,
    token: string
): Promise<Transaction> {
    const response = await fetch(`${API_BASE_URL}/transactions/${tid}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Failed to fetch transaction');
    }

    return response.json();
}
