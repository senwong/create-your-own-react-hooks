// source-map-resolve requires a synchronous CommonJS decoder for file paths.
// Node's unescape tolerates malformed escapes and preserves literal plus signs.
module.exports = require('querystring').unescape;
