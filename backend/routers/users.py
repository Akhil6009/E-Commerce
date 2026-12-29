
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from dependencies import get_db, get_current_user
from models import User

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


def require_admin(current_user: User):
    if (
        current_user.email.lower() != "arun@gmail.com"
        or current_user.role != "admin"
    ):
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )


@router.get("/")
def get_users(
    search: str = "",
    age: int | None = None,
    phone: str = "",
    domain: str = "",
    role: str = "",
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(User).filter(
        User.id != current_user.id
    ).order_by(User.id.asc())

    if search:
        query = query.filter(
            or_(
                User.username.ilike(f"%{search}%"),
                User.email.ilike(f"%{search}%")
            )
        )

    if age is not None:
        query = query.filter(User.age == age)

    if phone:
        query = query.filter(
            User.phone.ilike(f"%{phone}%")
        )

    if domain:
        query = query.filter(
            User.domain.ilike(f"%{domain}%")
        )

    if role:
        query = query.filter(User.role == role)

    total_users = query.count()

    users = (
        query
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    return {
        "users": [
            {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "age": user.age,
                "phone": user.phone,
                "domain": user.domain,
                "role": user.role
            }
            for user in users
        ],
        "total_users": total_users,
        "current_page": page,
        "total_pages": (total_users + limit - 1) // limit,
        "limit": limit
    }


@router.put("/{user_id}")
def update_user(
    user_id: int,
    username: str,
    email: str,
    age: int | None = None,
    phone: str = "",
    domain: str = "",
    role: str | None = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    require_admin(current_user)

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.email.lower() == "arun@gmail.com":
        if email.lower() != "arun@gmail.com" or role == "user":
            raise HTTPException(
                status_code=403,
                detail="Cannot change the primary admin account."
            )

    existing_email = db.query(User).filter(
        User.email == email,
        User.id != user_id
    ).first()

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    if role is not None:
        if role not in ["user", "admin"]:
            raise HTTPException(
                status_code=400,
                detail="Invalid role"
            )

        user.role = role

    user.username = username
    user.email = email
    user.age = age
    user.phone = phone
    user.domain = domain

    db.commit()
    db.refresh(user)

    return {
        "message": "User updated successfully",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "age": user.age,
            "phone": user.phone,
            "domain": user.domain,
            "role": user.role
        }
    }


@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    require_admin(current_user)

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.email.lower() == "arun@gmail.com":
        raise HTTPException(
            status_code=403,
            detail="Cannot delete the primary admin account."
        )

    db.delete(user)
    db.commit()

    return {
        "message": "User deleted successfully",
        "deleted_user_id": user_id
    }
