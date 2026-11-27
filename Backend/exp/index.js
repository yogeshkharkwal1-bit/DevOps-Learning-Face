// Note: Requires mango.js and banana.js — CommonJS equivalent of ES import
const mango = require('./mango.js');
const banana = require('./banana.js');

// Note: Combines both imported fruit objects into a single collection array
let fruits = [mango, banana];

// Note: Exports the fruits array directly — consumers get [mango, banana] from this module
module.exports = [mango,banana];