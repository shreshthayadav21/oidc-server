# OIDC Server

A custom OpenID Connect (OIDC) authentication server built with Node.js and TypeScript. This project implements secure authentication and authorization flows using modern web standards like OAuth 2.0 and OIDC.

---

## 🚀 Features

* OpenID Connect compliant authentication
* OAuth 2.0 authorization flows
* JWT-based access and ID tokens
* Secure key generation (RSA)
* Session & token management
* Modular and scalable architecture

---

## 🛠️ Tech Stack

* Node.js
* TypeScript
* Express.js
* Drizzle ORM (if used)
* PostgreSQL / any database (customizable)

---

## 📁 Project Structure

```
oidc-server/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── index.ts
├── cert/
│   ├── private-key.pem
│   └── public-key.pem
├── drizzle.config.json
├── tsconfig.json
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```
git clone <your-repo-url>
cd oidc-server
```

### 2. Install dependencies

```
npm install
```
