
from database import SessionLocal
from models import User
from security import hash_password

db = SessionLocal()

users = [
    User(
        username="Arun",
        email="arun@gmail.com",
        hashed_password=hash_password("Admin@123"),
        phone="9876543210",
        age=25,
        domain="AI",
        role="admin"
    ),
    User(
        username="Vasanth",
        email="vasanth@gmail.com",
        hashed_password=hash_password("Vasanth@123"),
        phone="9876543211",
        age=24,
        domain="Data Science",
        role="admin"
    ),
    User(
        username="Rahul",
        email="rahul@gmail.com",
        hashed_password=hash_password("Rahul@123"),
        phone="9876543212",
        age=23,
        domain="Python",
        role="user"
    ),
    User(
        username="Kumar",
        email="kumar@gmail.com",
        hashed_password=hash_password("Kumar@123"),
        phone="9876543213",
        age=22,
        domain="Web Development",
        role="user"
    ),
    User(
        username="Priya",
        email="priya@gmail.com",
        hashed_password=hash_password("Priya@123"),
        phone="9876543214",
        age=24,
        domain="Machine Learning",
        role="user"
    ),
    User(
        username="Sanjay",
        email="sanjay@gmail.com",
        hashed_password=hash_password("Sanjay@123"),
        phone="9876543215",
        age=26,
        domain="Cloud Computing",
        role="user"
    ),
    User(
        username="Divya",
        email="divya@gmail.com",
        hashed_password=hash_password("Divya@123"),
        phone="9876543216",
        age=23,
        domain="Data Analytics",
        role="user"
    ),
    User(
        username="Karthik",
        email="karthik@gmail.com",
        hashed_password=hash_password("Karthik@123"),
        phone="9876543217",
        age=27,
        domain="Cybersecurity",
        role="user"
    ),
    User(
        username="Sneha",
        email="sneha@gmail.com",
        hashed_password=hash_password("Sneha@123"),
        phone="9876543218",
        age=22,
        domain="Frontend Development",
        role="user"
    ),
    User(
        username="Vijay",
        email="vijay@gmail.com",
        hashed_password=hash_password("Vijay@123"),
        phone="9876543219",
        age=25,
        domain="Backend Development",
        role="user"
    ),
    User(
        username="Ananya",
        email="ananya@gmail.com",
        hashed_password=hash_password("Ananya@123"),
        phone="9876543220",
        age=24,
        domain="Artificial Intelligence",
        role="user"
    ),
    User(
        username="Praveen",
        email="praveen@gmail.com",
        hashed_password=hash_password("Praveen@123"),
        phone="9876543221",
        age=28,
        domain="DevOps",
        role="user"
    ),
    User(
        username="Meena",
        email="meena@gmail.com",
        hashed_password=hash_password("Meena@123"),
        phone="9876543222",
        age=23,
        domain="UI/UX Design",
        role="user"
    ),
    User(
        username="Ajay",
        email="ajay@gmail.com",
        hashed_password=hash_password("Ajay@123"),
        phone="9876543223",
        age=26,
        domain="Java Development",
        role="user"
    ),
    User(
        username="Nithya",
        email="nithya@gmail.com",
        hashed_password=hash_password("Nithya@123"),
        phone="9876543224",
        age=21,
        domain="Data Engineering",
        role="user"
    ),
    User(
        username="Suresh",
        email="suresh@gmail.com",
        hashed_password=hash_password("Suresh@123"),
        phone="9876543225",
        age=29,
        domain="Database Administration",
        role="user"
    ),
    User(
        username="Harini",
        email="harini@gmail.com",
        hashed_password=hash_password("Harini@123"),
        phone="9876543226",
        age=22,
        domain="Cloud Computing",
        role="user"
    ),
    User(
        username="Manoj",
        email="manoj@gmail.com",
        hashed_password=hash_password("Manoj@123"),
        phone="9876543227",
        age=27,
        domain="Full Stack Development",
        role="user"
    ),
    User(
        username="Keerthana",
        email="keerthana@gmail.com",
        hashed_password=hash_password("Keerthana@123"),
        phone="9876543228",
        age=24,
        domain="Deep Learning",
        role="user"
    ),
    User(
        username="Gokul",
        email="gokul@gmail.com",
        hashed_password=hash_password("Gokul@123"),
        phone="9876543229",
        age=25,
        domain="Software Testing",
        role="user"
    )
]


try:
    admin_emails = {
        "arun@gmail.com",
        "vasanth@gmail.com"
    }

    for user_data in users:
        existing_user = db.query(User).filter(
            User.email == user_data.email
        ).first()

        if existing_user:
            if existing_user.email.lower() in admin_emails:
                existing_user.role = "admin"

            print(f"{user_data.email} already exists. Skipping.")

        else:
            db.add(user_data)
            print(f"{user_data.email} inserted successfully.")

    db.commit()
    print("Seeding completed successfully!")

except Exception as e:
    db.rollback()
    print("Seeding failed:", e)

finally:
    db.close()
