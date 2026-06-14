# Three-Way Match Engine (PO • GRN • Invoice)

Backend service for uploading Purchase Orders (PO), Goods Receipt Notes (GRN), and Invoices, extracting structured data using Gemini API, storing results in MongoDB, and performing item-level three-way matching.

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Gemini API
* Multer

---

# Objective

Build a backend that:

* Uploads PO / GRN / Invoice documents
* Extracts structured JSON using Gemini
* Stores extracted data in MongoDB
* Links documents using `poNumber`
* Supports out-of-order uploads
* Performs three-way matching
* Returns latest match state

---

# Project Structure

```text
src
│
├── config
├── controllers
├── routes
├── models
├── services
├── middleware
├── uploads
├── app.js
└── server.js

docs
│
├── postman_collection.json
├── sample-po.json
├── sample-grn.json
├── sample-invoice.json
└── sample-match.json
```

---

# Installation

## Clone Repository

```bash
git clone <your-github-repo>
cd three-way-match-engine
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create `.env`

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/threewaymatch

GEMINI_API_KEY=YOUR_API_KEY
```

---

# Run Project

```bash
npm run dev
```

Server:

```text
http://localhost:5000
```

---

# Architecture

```text
Upload File

↓

Multer Upload

↓

Gemini Parsing

↓

Structured JSON

↓

MongoDB Storage

↓

Three-Way Matching

↓

Match Result
```

---

# Data Model

## Document

```json
{
 "documentType":"invoice",
 "poNumber":"PO101",
 "parsedData":{}
}
```

---

## MatchResult

```json
{
 "poNumber":"PO101",
 "status":"matched",
 "reasons":[]
}
```

---

# Item Matching Logic

Matching is performed using:

```text
itemCode
```

Reason:

* Unique item identifier
* Avoids ambiguity
* Works consistently across PO, GRN, Invoice

---

# Matching Rules

### Rule 1

```text
GRN quantity ≤ PO quantity
```

---

### Rule 2

```text
Invoice quantity ≤ Total GRN quantity
```

---

### Rule 3

```text
Invoice quantity ≤ PO quantity
```

---

### Rule 4

```text
Invoice date ≤ PO date
```

---

# Out-of-Order Upload Handling

Documents are stored independently.

Whenever a document is uploaded:

```text
Upload

↓

Store

↓

Find Related Documents

↓

Run Matching

↓

Update Match State
```

Supported:

```text
Invoice → GRN → PO ✅

GRN → Invoice → PO ✅

PO → Invoice → GRN ✅
```

---

# API Endpoints

---

## Upload Document

```http
POST /documents/upload
```

Body (`form-data`):

| Key          | Type |
| ------------ | ---- |
| file         | File |
| documentType | Text |

Values:

```text
po
grn
invoice
```

---

## Get Parsed Document

```http
GET /documents/:id
```

---

## Get Match Result

```http
GET /match/:poNumber
```

---

# API Usage Examples

Import:

```text
docs/postman_collection.json
```

Included APIs:

```text
GET /

POST /documents/upload

GET /documents/:id

GET /match/:poNumber
```

---

# Example Outputs

Example responses are included in:

```text
docs/sample-po.json

docs/sample-grn.json

docs/sample-invoice.json

docs/sample-match.json
```

---

## Sample Parsed JSON

```json
{
 "poNumber":"CI4PO05788",

 "poDate":"2026-06-01",

 "vendorName":"ABC Supplier",

 "items":[
   {
     "itemCode":"ITEM001",
     "description":"Laptop",
     "quantity":10
   }
 ]
}
```

---

## Sample Match Result

```json
{
 "poNumber":"CI4PO05788",

 "status":"matched",

 "reasons":[],

 "poId":"xxxxx",

 "grnIds":[
   "xxxxx"
 ],

 "invoiceIds":[
   "xxxxx"
 ]
}
```

Mismatch example:

```json
{
 "status":"mismatch",

 "reasons":[
   "invoice_qty_exceeds_grn_qty"
 ]
}
```

---

# Assumptions

* One PO per `poNumber`
* Multiple GRNs allowed
* Multiple Invoices allowed
* Item matching uses `itemCode`
* Gemini returns valid structured output

---

# Tradeoffs

* Matching recalculates after every upload
* Uploaded files stored locally
* No authentication

---

# Improvements

With additional time:

* Authentication
* Cloud storage
* Queue-based parsing
* Retry mechanism
* Unit testing
* Swagger documentation
* Docker support

---

# Author

Piyush Mishra
