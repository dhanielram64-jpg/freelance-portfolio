# Code audit findings (sample.js)

1. HIGH - no error handling: XHR errors are unhandled; add onerror handler.
2. MEDIUM - no timeout: add xhr.timeout = 10000.
3. LOW - no input validation: validate url is a string.

Recommendation: wrap in try/catch, set timeout, guard url.
