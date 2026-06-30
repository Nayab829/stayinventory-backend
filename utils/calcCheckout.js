export function calcCheckout(checkInDate, noOfNights) {
    return new Date(checkInDate.getTime() + noOfNights * 86_400_000);
}
