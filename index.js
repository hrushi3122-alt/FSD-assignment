let name = "Wireless Headphones";
let basePrice = 1000;
let discountPercent = 20;
let taxRate = 18;
let stockStatus = "in_stock";


function calculateDiscountedPrice(price, discount) {

    let discountAmount = (price * discount) / 100;

    let discountedPrice = price - discountAmount;

    return discountedPrice;

}


function calculateTax(price, taxRate) {

    let taxAmount = (price * taxRate) / 100;

    return taxAmount;

}


function calculateFinalPrice(price, discount, taxRate) {

    let discountedPrice = calculateDiscountedPrice(price, discount);

    let taxAmount = calculateTax(discountedPrice, taxRate);

    let finalPrice = discountedPrice + taxAmount;

    return finalPrice;

}


function isFreeShipping(finalPrice) {

    if (finalPrice >= 500) {

        return "Free Shipping";

    } else {

        return "Shipping: Rs.49";

    }

}


function getStockMessage(status) {

    if (status === "in_stock") {

        return "In Stock";

    } else if (status === "limited") {

        return "Limited Stock";

    } else {

        return "Out of Stock";

    }

}


let discountedPrice = calculateDiscountedPrice(basePrice, discountPercent);

let taxAmount = calculateTax(discountedPrice, taxRate);

let finalPrice = calculateFinalPrice(basePrice, discountPercent, taxRate);

let shippingMessage = isFreeShipping(finalPrice);

let stockMessage = getStockMessage(stockStatus);

console.log("========== SHOPPING SUMMARY ==========");

console.log("Product Name: " + name);

console.log("Original Price: Rs." + basePrice);

console.log("Discount: " + discountPercent + "%");

console.log("Discounted Price: Rs." + discountedPrice);

console.log("Tax Rate: " + taxRate + "%");

console.log("Tax Amount: Rs." + taxAmount);

console.log("Final Price: Rs." + finalPrice);

console.log("Shipping: " + shippingMessage);

console.log("Stock Status: " + stockMessage);

console.log("======================================");
