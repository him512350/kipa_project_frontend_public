export type TransactionStatus = "PREPARE" | "PROCESSING" | "SUCCESS";

export interface TransactionProduct {
    pid: number;
    productSlug: string;
    name: string;
    imageUrl: string;
    price: number;
    quantity: number;
}

export interface Transaction {
    tid: number;
    buyerUid: number;
    datetime: string;
    status: TransactionStatus;
    total: number;
    items: TransactionProduct[];
}
