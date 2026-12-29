
from database import SessionLocal
from models import Product

db = SessionLocal()

products = [
    {
        "name": "iPhone 16",
        "description": "Apple smartphone with advanced camera and A18 chip",
        "price": 79999,
        "category": "Electronics"
    },
    {
        "name": "Samsung Galaxy S25",
        "description": "Samsung flagship smartphone with AMOLED display",
        "price": 84999,
        "category": "Electronics"
    },
    {
        "name": "MacBook Air M4",
        "description": "Apple laptop with M4 chip and 16GB RAM",
        "price": 99900,
        "category": "Laptops"
    },
    {
        "name": "Dell Inspiron 15",
        "description": "15-inch laptop suitable for work and everyday use",
        "price": 58999,
        "category": "Laptops"
    },
    {
        "name": "Sony WH-1000XM5",
        "description": "Wireless noise cancelling headphones",
        "price": 24999,
        "category": "Accessories"
    },
    {
        "name": "Apple Watch Series 10",
        "description": "Smartwatch with health and fitness tracking features",
        "price": 42900,
        "category": "Wearables"
    },
    {
        "name": "iPad Air M3",
        "description": "Apple tablet with M3 chip",
        "price": 59900,
        "category": "Tablets"
    },
    {
        "name": "Logitech MX Master 3S",
        "description": "Wireless ergonomic mouse for productivity",
        "price": 8995,
        "category": "Accessories"
    },
    {
        "name": "Samsung 4K Smart TV",
        "description": "55-inch 4K UHD Smart LED television",
        "price": 54999,
        "category": "Televisions"
    },
    {
        "name": "JBL Flip 6",
        "description": "Portable Bluetooth speaker with powerful sound",
        "price": 9999,
        "category": "Audio"
    }
]

try:
    added_count = 0

    for product_data in products:
        existing_product = db.query(Product).filter(
            Product.name == product_data["name"]
        ).first()

        if not existing_product:
            new_product = Product(**product_data)
            db.add(new_product)
            added_count += 1

    db.commit()

    print(f"{added_count} products added successfully.")

except Exception as e:
    db.rollback()
    print("Error while seeding products:", e)

finally:
    db.close()
