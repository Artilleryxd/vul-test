# Vulnerability Report — vul-test Codebase

This document catalogs the 3 intentionally introduced vulnerabilities for testing purposes.

---

## Vulnerability 1 — Hardcoded AWS Secret Key

| Field | Detail |
|---|---|
| **File** | `src/components/UserProfile.tsx` |
| **Line** | 4 |
| **CWE** | CWE-798 (Use of Hard-coded Credentials) |
| **Severity** | Critical |
| **Description** | An AWS secret access key is stored directly in the source code. Anyone with repository access can read and misuse it. The key also persists in git history even if later deleted. |

```ts
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";
```

---

## Vulnerability 2 — Cross-Site Scripting (XSS) via `dangerouslySetInnerHTML`

| Field | Detail |
|---|---|
| **File** | `src/components/UserProfile.tsx` |
| **Line** | 27 |
| **CWE** | CWE-79 (Improper Neutralization of Input During Web Page Generation) |
| **Severity** | High |
| **Description** | The user's `bio` field, which comes from an external API, is rendered as raw HTML using React's `dangerouslySetInnerHTML` without any sanitization. An attacker can inject malicious scripts through their bio that execute in other users' browsers. |

```tsx
return <div dangerouslySetInnerHTML={{ __html: user.bio }} />;
```

---

## Vulnerability 3 — SQL Injection via String Concatenation

| Field | Detail |
|---|---|
| **File** | `src/utils/api.ts` |
| **Line** | 3 |
| **CWE** | CWE-89 (SQL Injection) |
| **Severity** | Critical |
| **Description** | User-supplied input (`name`) is concatenated directly into a SQL query string with no parameterization or escaping. An attacker can supply a crafted input like `' OR '1'='1` to bypass authentication, extract data, or modify the database. |

```ts
const query = "SELECT * FROM users WHERE username = '" + name + "'";
```

---

## Summary

| # | Vulnerability | CWE | Severity | File |
|---|---|---|---|---|
| 1 | Hardcoded AWS Secret Key | CWE-798 | Critical | `src/components/UserProfile.tsx` |
| 2 | XSS via dangerouslySetInnerHTML | CWE-79 | High | `src/components/UserProfile.tsx` |
| 3 | SQL Injection | CWE-89 | Critical | `src/utils/api.ts` |
