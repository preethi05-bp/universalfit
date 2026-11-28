# UniversalFit – Smart Clothing Size Recommendation System

UniversalFit is a web-based clothing size recommendation platform designed to help users find suitable clothing sizes across different brands using their personal body measurements.

Users can save their measurements, enter or extract product size charts, and receive personalized size recommendations based on the comparison between their body measurements and the selected product's size chart.

## Key Features

- **User Authentication:** Secure registration and login functionality.
- **Personal Measurement Profile:** Save and manage body measurements in one place.
- **Size Chart Management:** Enter clothing size-chart measurements manually.
- **OCR-Based Size Chart Extraction:** Upload a size-chart screenshot and extract measurement information using Optical Character Recognition.
- **Measurement Unit Conversion:** Convert extracted inch measurements into centimetres.
- **Personalized Size Recommendation:** Compare body measurements with product size charts to recommend a suitable size.
- **Fit Preference:** Consider the user's preferred clothing fit.
- **Product Information:** Enter product names, brand names and product URLs.
- **Recommendation History:** View previous size recommendations.
- **Brand Comparison:** Compare recommendations across different brands.
- **Product Tracking:** Keep product information and links with saved recommendations.

## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Tesseract.js

### Backend
- Python
- Django
- Django REST Framework
- SQLite
- Token Authentication

## Project Workflow

1. Register or log in to UniversalFit.
2. Enter and save personal body measurements.
3. Select a clothing category.
4. Choose between body measurements and garment measurements.
5. Enter a size chart manually or upload a size-chart screenshot for OCR extraction.
6. Review the extracted measurements in centimetres.
7. Enter product details and brand information.
8. Generate a personalized size recommendation.
9. Save and revisit recommendations through history.

## Supported Product Platforms

The current prototype supports product URL recognition for:
- Amazon
- Flipkart
- Myntra

Product details and size charts can currently be entered manually or extracted from uploaded size-chart images.

## Project Structure

```text
universalfit/
│
├── backend/
│   ├── config/
│   ├── users/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/preethi05-bp/universalfit.git
cd universalfit
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173/`

## Future Enhancements

- Automatic product information and size-chart fetching from supported shopping platforms.
- Improved OCR accuracy and support for different size-chart formats.
- Enhanced size recommendation algorithms.
- More clothing categories and brand-specific size data.
- Advanced fit analysis and recommendation features.

## Project Objective

The objective of UniversalFit is to simplify online clothing size selection by providing personalized recommendations based on individual body measurements, helping users make more informed clothing purchases.

---

**UniversalFit – Fit Better. Shop Smarter.**
