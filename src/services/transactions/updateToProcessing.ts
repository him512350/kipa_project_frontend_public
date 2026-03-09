import { API_BASE_URL } from '@/src/lib/constants';

export async function updateToProcessing(tid: number, token: string): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/transactions/${tid}/payment`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });
    if (!response.ok) {
        throw new Error('Failed to update transaction to processing');
    }
    // Return the Stripe checkout URL
    return response.text();
}
