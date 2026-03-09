import { Transaction } from '@/src/types/transaction.types';
import { API_BASE_URL } from '@/src/lib/constants';

export async function updateToSuccess(tid: number, token: string): Promise<Transaction> {
    const response = await fetch(`${API_BASE_URL}/transactions/${tid}/success`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to update transaction to success');
    }

    return response.json();
}
