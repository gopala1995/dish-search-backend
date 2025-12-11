# Dish Search Backend

Implements a small Node + MySQL backend for searching restaurants by dish name and mandatory price range (take-home assignment). See original instructions: included in project upload.

## Features
- Stores restaurants, menu items and orders
- Endpoint: `GET /search/dishes?name=<dish>&minPrice=<min>&maxPrice=<max>`
  - Returns top 10 restaurants where that dish has been ordered the most AND the dish price falls within the [minPrice, maxPrice] range.

## Installation

1. Clone repo
```bash
git clone <your-repo-url>
cd dish-search-backend
