# Café Fausse - Fine Dining Restaurant Web Application

A full-stack web application for Café Fausse, a fine-dining restaurant featuring online reservations, menu display, image gallery, and newsletter signup.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Online Reservations** - Real-time table availability checking
- **Digital Menu** - Categorized menu with prices and descriptions
- **Email Newsletter** - Subscribe for updates and promotions
- **Image Gallery** - Lightbox feature for enlarged viewing
- **Awards & Reviews** - Showcase restaurant achievements
- **Contact Information** - Location, hours, and contact details

## 🛠 Technology Stack

### Frontend

- **React 18** - UI library
- **React Router DOM** - Navigation and routing
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with Flexbox/Grid

### Backend

- **Flask 2.3.3** - Python web framework
- **Flask-CORS** - Cross-origin resource sharing
- **SQLite** - Lightweight database (development)
- **PostgreSQL** - Production database (optional)

### Development Tools

- **Node.js** - JavaScript runtime
- **Python 3.8+** - Python runtime
- **npm** - Package manager
- **pip** - Python package manager

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/downloads/)
- **npm** (comes with Node.js)
- **pip** (comes with Python)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check Python version
python --version

# Check pip version
pip --version
```

# BE

python -m venv venv
venv\Scripts\activate

pip install -r requirements.txt

python app.py

# FE

npm install
npm install react-router-dom axios

npm start
