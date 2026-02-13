# ESA Pets API

REST API sederhana menggunakan **Node.js + Express** untuk menyelesaikan case study pengolahan data hewan peliharaan milik Esa dan beberapa fitur lainnya.

---

## Tech Stack

- Node.js
- Express.js
- JavaScript (ES6)
- JSON

---

## Cara Menjalankan Project

### 1. Install Dependencies

```bash
npm install
```

---

### 2. Jalankan Server

```bash
node app.js
```

atau

```bash
nodemon app.js
```

---

### 3. Server Berjalan di

```
http://localhost:3000
```

---

# BASE URL

```
http://localhost:3000/api
```

---

# PETS API

Berikut Postman documentasi untuk Pets API:
https://documenter.getpostman.com/view/11096321/2sBXcBmgym

## 1. Get All Pets

### Endpoint

```
GET /api/pets
```

### Deskripsi

Menampilkan semua hewan peliharaan Esa.

---

## 2. Get Favorite Pets (Sorting)

### Endpoint

```
GET /api/pets/favorites?sort=asc
GET /api/pets/favorites?sort=desc
```

### Deskripsi

Menampilkan hewan kesayangan Esa dengan urutan ascending atau descending.

---

## 3. Get Palindrome Pets

### Endpoint

```
GET /api/pets/palindromes
```

### Deskripsi

Menampilkan hewan yang memiliki nama palindrome beserta panjang string.

---

## 4. Count Pets by Type

### Endpoint

```
GET /api/pets/count-by-type
```

### Deskripsi

Menghitung jumlah hewan berdasarkan jenisnya.

---

## 5. Add Rino (Badak Jawa)

### Endpoint

```
POST /api/pets/add-rino
```

### Deskripsi

Menambahkan hewan baru: Badak Jawa bernama Rino.

---

## 6. Update Breed Kucing

### Endpoint

```
PUT /api/pets/cat-update
```

### Deskripsi

Mengubah semua kucing Persia menjadi Maine Coon.

---

# NUMBERS API

## 7. Get Even Numbers

### Endpoint

```
GET /api/even-numbers
```

### Deskripsi

Menampilkan bilangan genap dari array:

```
[15,18,3,9,6,2,12,14]
```

Beserta total penjumlahannya.

---

# UTILS API

## 8. Check Anagram

### Endpoint

```
POST /api/utils/check-anagram
```

### Body (JSON)

```json
{
	"string1": "listen",
	"string2": "silent"
}
```

### Deskripsi

Mengecek apakah dua string merupakan anagram.

---

## 9. Format JSON Data

### Endpoint

```
GET /api/utils/format-json
```

### Deskripsi

Mengubah struktur data dari:

```
assets/json/case.json
```

Menjadi format nested seperti:

- Total global
- Group by category
- Group by code
- List item

---

# Cara Testing (Postman)

1. Jalankan server
2. Gunakan base URL:

```
http://localhost:3000/api
```

3. Pilih endpoint sesuai kebutuhan

---

# Penggunaan AI Assistance

Beberapa bagian pengembangan dibantu dengan ChatGPT untuk:

- Refactoring kode
- Penjelasan algoritma

Prompt yang digunakan:

```
Format flat JSON data into a nested structure using Node.js. Each data item has category, code, name, and total properties. Group data by category, then within each category by code, while calculating totals at each level and arranging a list of items with name and total.
```
