# Vulnerability Report — vul-test Codebase

This document catalogs all intentionally introduced vulnerabilities across 4 files for testing purposes.

---

## File 1: `src/components/UserProfile.tsx`

| # | Vulnerability | CWE | Severity | Line(s) | Description |
|---|---|---|---|---|---|
| 1 | **Hardcoded API Keys & Secrets** | CWE-798 | Critical | 4–7 | API key, database password, AWS secret key, and JWT secret are embedded directly in source code. |
| 2 | **Insecure Transport (HTTP)** | CWE-319 | High | 25 | API call uses `http://` instead of `https://`, sending data (including the API key) in plaintext. |
| 3 | **Sensitive Data in localStorage** | CWE-922 | High | 28–31 | Auth tokens, passwords, credit card numbers, and SSN are stored in `localStorage`, accessible to any XSS. |
| 4 | **XSS via `dangerouslySetInnerHTML`** | CWE-79 | High | 37 | User-controlled `bio` field is rendered as raw HTML without sanitization. |
| 5 | **XSS via `innerHTML`** | CWE-79 | High | 42 | Direct assignment of user-controlled content to `element.innerHTML`. |
| 6 | **Code Injection via `eval()`** | CWE-95 | Critical | 49 | User-supplied search query is passed directly into `eval()`. |
| 7 | **Open Redirect** | CWE-601 | Medium | 55 | `window.location.href` is set from user-controlled input with no validation. |
| 8 | **XSS via `document.write()`** | CWE-79 | High | 59 | User-controlled username is interpolated into `document.write()`. |
| 9 | **Insecure Randomness** | CWE-330 | Medium | 64 | `Math.random()` is used to generate session tokens (predictable, not cryptographically secure). |
| 10 | **Insecure `postMessage` Listener** | CWE-345 | High | 69–77 | `message` event handler does not validate `event.origin`, accepting commands from any origin. |
| 11 | **DOM-based XSS via Script Injection** | CWE-79 | Critical | 82–84 | User-submitted comment is inserted into a dynamically created `<script>` element. |
| 12 | **`javascript:` Protocol XSS** | CWE-79 | High | 107 | User-controlled data used in an `<a href="javascript:...">` link. |
| 13 | **Sensitive Data in URL / Tracking Pixel** | CWE-598 | Medium | 114 | User email and API key are leaked in an image `src` URL over HTTP. |

---

## File 2: `src/utils/api.ts`

| # | Vulnerability | CWE | Severity | Line(s) | Description |
|---|---|---|---|---|---|
| 14 | **Hardcoded Database Credentials** | CWE-798 | Critical | 2–8 | Production database host, username, and password stored directly in code. |
| 15 | **SQL Injection (String Concatenation)** | CWE-89 | Critical | 12 | User input concatenated directly into a SQL `SELECT` query. |
| 16 | **SQL Injection (Template Literal)** | CWE-89 | Critical | 18 | User input interpolated into a SQL query via template literals. |
| 17 | **SQL Injection (DELETE)** | CWE-89 | Critical | 23 | Unsanitized `userId` concatenated into a `DELETE` statement. |
| 18 | **SQL Injection (UPDATE)** | CWE-89 | Critical | 28 | Unsanitized user input in an `UPDATE` statement. |
| 19 | **NoSQL Injection** | CWE-943 | High | 33–36 | User input placed directly into a MongoDB `$where` expression. |
| 20 | **Command Injection (Concatenation)** | CWE-78 | Critical | 41 | Unsanitized filename concatenated into a shell command string. |
| 21 | **Command Injection (Template Literal)** | CWE-78 | Critical | 46 | Unsanitized file paths interpolated into an `imagemagick` command. |
| 22 | **Path Traversal** | CWE-22 | High | 50 | User-supplied filename appended to a directory path with no `../` filtering. |
| 23 | **Insecure Deserialization + eval** | CWE-502 | Critical | 59–64 | Untrusted JSON input is parsed and a `transform` field is passed to `eval()`. |
| 24 | **Prototype Pollution** | CWE-1321 | High | 69–82 | Recursive object merge does not guard against `__proto__` or `constructor.prototype` keys. |
| 25 | **ReDoS (Email Regex)** | CWE-1333 | Medium | 86 | Email validation regex is susceptible to catastrophic backtracking. |
| 26 | **ReDoS (URL Regex)** | CWE-1333 | Medium | 92 | URL validation regex is susceptible to catastrophic backtracking. |
| 27 | **Weak Password Hashing** | CWE-328 | High | 97–103 | A trivial homebrew hash function is used instead of bcrypt/argon2. |
| 28 | **Timing-Attack-Vulnerable Comparison** | CWE-208 | Medium | 107 | Direct `===` comparison of tokens leaks information via response timing differences. |
| 29 | **Insecure OTP Generation** | CWE-330 | Medium | 112 | `Math.random()` is used to generate one-time passwords. |
| 30 | **Sensitive Data Logging** | CWE-532 | High | 118 | Username and plaintext password are logged to `console.log`. |
| 31 | **Hardcoded Admin Backdoor** | CWE-798 | Critical | 121 | A hidden `admin/admin123!backdoor` credential bypasses authentication. |
| 32 | **Credentials Sent Insecurely** | CWE-319 | High | 125–130 | Auth request sent over HTTP with the DB password used as a Bearer token. |

---

## File 3: `src/config/settings.ts`

| # | Vulnerability | CWE | Severity | Line(s) | Description |
|---|---|---|---|---|---|
| 33 | **Hardcoded Stripe / SendGrid / GitHub / Firebase Keys** | CWE-798 | Critical | 4–11 | Live production API keys for multiple services stored in source code. |
| 34 | **Hardcoded MongoDB & Redis Connection Strings** | CWE-798 | Critical | 14–15 | Full connection URIs with embedded usernames and passwords. |
| 35 | **Hardcoded OAuth Client Secrets** | CWE-798 | Critical | 18–19 | Google and Facebook OAuth secrets in plaintext. |
| 36 | **Hardcoded Encryption Key & Private Key** | CWE-321 | Critical | 22–27 | AES key and RSA private key stored directly in code. |
| 37 | **Disabled SSL/TLS Verification** | CWE-295 | High | 31–33 | `rejectUnauthorized: false` disables certificate validation, enabling MITM attacks. |
| 38 | **Overly Permissive CORS** | CWE-942 | High | 37–41 | `origin: "*"` with `credentials: true` allows any website to make authenticated requests. |
| 39 | **Insecure Cookie Configuration** | CWE-614 | High | 45–49 | Cookies are not `httpOnly`, not `secure`, have `sameSite: "none"`, and an excessively long max-age. |
| 40 | **Weak Password Policy** | CWE-521 | Medium | 53–60 | Minimum 4 characters, no complexity requirements, no brute-force lockout. |
| 41 | **Weak Session Secret** | CWE-798 | High | 64 | `"keyboard cat"` is a well-known default session secret. |
| 42 | **Debug Settings Enabled in Production** | CWE-489 | Medium | 72–79 | Debug mode, verbose errors, stack traces, and public admin panel all enabled. |

---

## File 4: `src/components/AuthForm.tsx`

| # | Vulnerability | CWE | Severity | Line(s) | Description |
|---|---|---|---|---|---|
| 43 | **Credentials Logged to Console** | CWE-532 | High | 18 | Username and password printed via `console.log` on every login attempt. |
| 44 | **Credentials in GET URL Parameters** | CWE-598 | Critical | 23 | Username and password sent as query parameters, visible in browser history, logs, and referrer headers. |
| 45 | **Sensitive Data in localStorage** | CWE-922 | High | 29–31 | Auth tokens and raw credentials stored in `localStorage`. |
| 46 | **Insecure Cookie (No Flags)** | CWE-614 | Medium | 34 | Session cookie set without `HttpOnly`, `Secure`, or `SameSite` flags. |
| 47 | **Verbose Error Messages** | CWE-209 | Medium | 38 | Server version, DB type, and username revealed in error messages shown to the user. |
| 48 | **Stack Trace Exposure** | CWE-209 | Medium | 42 | Full JavaScript stack trace shown to end users on error. |
| 49 | **Password Reset via GET (No CSRF)** | CWE-352 | High | 48–53 | Password reset triggered by a GET request with no CSRF token. |
| 50 | **XSS via `innerHTML` in Error Display** | CWE-79 | High | 70–73 | Error message rendered using `innerHTML`, allowing injected markup to execute. |
| 51 | **Form Submits over HTTP** | CWE-319 | High | 82 | Form `action` attribute points to an `http://` URL. |
| 52 | **No CSRF Token on Form** | CWE-352 | High | 82 | Login form has no CSRF token protection. |
| 53 | **Password in Plaintext Input Field** | CWE-549 | Medium | 101 | Password input uses `type="text"` instead of `type="password"`. |
| 54 | **Hidden Fields with Internal Keys** | CWE-615 | Medium | 117–119 | Hidden form fields expose internal API version, debug flags, and secret keys. |

---

## File 5: `src/utils/helpers.ts`

| # | Vulnerability | CWE | Severity | Line(s) | Description |
|---|---|---|---|---|---|
| 55 | **Code Injection via `new Function()`** | CWE-95 | Critical | 5 | User-controlled expression passed to `Function` constructor (equivalent to `eval`). |
| 56 | **Code Injection via `eval()` in Templates** | CWE-95 | Critical | 10–12 | Template rendering uses `eval()` with `with(context)` on user-supplied expressions. |
| 57 | **XSS via `outerHTML`** | CWE-79 | High | 16–19 | User-provided HTML assigned directly to `element.outerHTML`. |
| 58 | **Implicit `eval` via `setTimeout` String** | CWE-95 | High | 23 | `setTimeout` called with a string argument, which is implicitly evaluated as code. |
| 59 | **Implicit `eval` via `setInterval` String** | CWE-95 | High | 27 | `setInterval` called with a string argument. |
| 60 | **Insecure URL Construction (No Encoding)** | CWE-116 | Medium | 31–35 | URL parameters built via string concatenation without `encodeURIComponent`. |
| 61 | **Unsafe Iframe Creation** | CWE-601 | Medium | 39–44 | User-controlled URL used as iframe `src` with no validation or allowlist. |
| 62 | **DOM XSS via `location.hash`** | CWE-79 | High | 49–53 | Hash parameter value injected directly into `innerHTML`. |
| 63 | **Open Redirect via Hash** | CWE-601 | Medium | 55–57 | `window.location.href` set from a hash URL parameter. |
| 64 | **Code Execution via Hash** | CWE-95 | Critical | 59–61 | `eval()` called on a hash parameter value. |
| 65 | **Unsanitized Config Injection** | CWE-79 | High | 67 | Parsed JSON value rendered via `innerHTML` without sanitization. |
| 66 | **Sensitive Data Logging (Payment)** | CWE-532 | Critical | 72 | Full credit card number and CVV logged to console. |
| 67 | **Sensitive Data in Error Messages** | CWE-209 | High | 74–78 | Full card number and CVV exposed in thrown error messages. |
| 68 | **Sensitive Data Returned in Response** | CWE-200 | High | 81–83 | Full card number and CVV returned in the function result object. |
| 69 | **Insufficient Path Sanitization** | CWE-22 | Medium | 88 | Filename sanitizer only strips a few special chars, does not block `../` traversal. |
| 70 | **SSRF via User-Controlled URL** | CWE-918 | High | 93 | `fetch()` called with a fully user-controlled URL — no validation or allowlist. |
| 71 | **Base64 Masquerading as Encryption** | CWE-327 | High | 97–103 | `btoa()`/`atob()` is used as "encryption" — offers zero cryptographic security. |
| 72 | **Race Condition (TOCTOU)** | CWE-367 | Medium | 107–113 | Check-then-act pattern with async gap allows duplicate processing. |
| 73 | **Missing Input Validation on Discount** | CWE-20 | Medium | 117 | No bounds checking — negative or >100% discount values lead to logic bugs. |

---

## Summary

| Severity | Count |
|---|---|
| **Critical** | 20 |
| **High** | 33 |
| **Medium** | 20 |
| **Total** | **73** |

### Vulnerability Categories

| Category | Count |
|---|---|
| Hardcoded Secrets / Credentials | 12 |
| XSS (Cross-Site Scripting) | 12 |
| Injection (SQL / NoSQL / Command / Code) | 14 |
| Insecure Transport / Configuration | 10 |
| Sensitive Data Exposure / Logging | 10 |
| Authentication & Session Issues | 7 |
| Open Redirect | 3 |
| Other (CORS, CSRF, ReDoS, Race Condition, etc.) | 5 |
