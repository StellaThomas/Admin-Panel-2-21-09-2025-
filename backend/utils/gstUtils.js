const GSTMaster = require('../models/GSTMaster');


async function resolveRate(product) {
if (product.gst?.custom_rate != null) return product.gst.custom_rate;
if (product.gst?.gst_master) {
const g = await GSTMaster.findById(product.gst.gst_master).lean();
return g ? g.rate : 0;
}
return 0;
}


async function calculatePriceBreakdown(product, priceOverride = null) {
const price = priceOverride ?? product.defaultSellingPrice ?? product.mrp;
const rate = await resolveRate(product);
if (!rate) return { basePrice: price, gstAmount: 0, rate };


if (product.gst?.price_includes_gst) {
const basePrice = +(price / (1 + rate / 100)).toFixed(2);
const gstAmount = +(price - basePrice).toFixed(2);
return { basePrice, gstAmount, rate };
} else {
const gstAmount = +((price * rate) / 100).toFixed(2);
const basePrice = +price.toFixed(2);
return { basePrice, gstAmount, rate };
}
}


module.exports = { calculatePriceBreakdown, resolveRate };