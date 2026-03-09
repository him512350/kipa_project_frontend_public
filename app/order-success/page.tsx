import { Suspense } from 'react';
import OrderSuccessContent from './OrderSuccessContent';
import OrderSuccessSkeleton from '@/src/components/order/OrderSuccessSkeleton';

export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<OrderSuccessSkeleton />}>
            <OrderSuccessContent />
        </Suspense>
    );
}
