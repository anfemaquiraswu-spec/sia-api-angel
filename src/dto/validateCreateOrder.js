function validateCreateOrder(playload) {
    const errors = []


    if (!playload.customerId) {
        errors.push('customerId is required')
    }


    if (Array.isArray(playload.items) || playload.items.length === 0) {
        errors.push("At least one item is required");
}


if (Array.isArray(playload.items)) {
    playload.items.forEach((item, index) => {
        if (!item.productId) {
            errors.push(Item ${index + 1}: productId is required);
        }


        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            errors.push(Item ${index + 1}: quantity must be a positive integer);
        }


    });
}
}