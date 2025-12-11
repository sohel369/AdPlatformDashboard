/**
 * Pricing Calculator - Real Calculation Logic
 * Base: $200, +$50 per 5 miles, Discounts: 6mo=15%, 12mo=25%
 */

const BASE_FEE = 200;

function calculatePricing() {
    const radius = parseInt(document.getElementById('radius-input').value);
    const duration = parseInt(document.getElementById('duration-select').value);

    // Calculate radius cost: +$50 per 5 miles
    const radiusCost = Math.floor(radius / 5) * 50;
    const subtotal = BASE_FEE + radiusCost;

    // Apply discount
    let discountPercent = 0;
    if (duration === 6) discountPercent = 15;
    if (duration === 12) discountPercent = 25;

    const discountAmount = Math.floor(subtotal * (discountPercent / 100));
    const total = subtotal - discountAmount;

    // Update UI
    document.getElementById('radius-value').textContent = radius;
    document.getElementById('radius-miles').textContent = radius;
    document.getElementById('base-fee').textContent = `$${BASE_FEE}`;
    document.getElementById('radius-cost').textContent = `$${radiusCost}`;
    document.getElementById('subtotal').textContent = `$${subtotal}`;
    document.getElementById('discount-percent').textContent = discountPercent;
    document.getElementById('discount-amount').textContent = `-$${discountAmount}`;
    document.getElementById('total-cost').textContent = `$${total}`;
}

function init() {
    document.getElementById('radius-input').addEventListener('input', calculatePricing);
    document.getElementById('duration-select').addEventListener('change', calculatePricing);
    calculatePricing();
}

document.addEventListener('DOMContentLoaded', init);
