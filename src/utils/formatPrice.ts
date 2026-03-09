export function formatPrice(price:number, currency: string= '$'):string {
    return `${currency}${price.toLocaleString('en-HK',{
            minimumFractionDigits:2,
            maximumFractionDigits:2
        })}`;
}