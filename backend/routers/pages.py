
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from models import User
from dependencies import get_current_user
from database import get_db
from schemas import ProfileUpdate


router = APIRouter(prefix="/pages", tags=["Pages"])


@router.get("/profile")
def profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing_user = db.query(User).filter(
        User.id == current_user.id
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "message": "Welcome to your profile",
        "user_id": existing_user.id,
        "username": existing_user.username,
        "email": existing_user.email,
        "age": existing_user.age,
        "phone": existing_user.phone,
        "domain": existing_user.domain,
        "role": existing_user.role
    }

@router.put("/profile")
def update_profile(
    profile_data: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing_user = db.query(User).filter(
        User.id == current_user.id
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    update_data = profile_data.model_dump(exclude_unset=True)

    if "email" in update_data:
        email_exists = db.query(User).filter(
            User.email == update_data["email"],
            User.id != current_user.id
        ).first()

        if email_exists:
            raise HTTPException(
                status_code=400,
                detail="Email already registered"
            )

    for field, value in update_data.items():
        setattr(existing_user, field, value)

    db.commit()
    db.refresh(existing_user)

    return {
        "message": "Profile updated successfully",
        "user_id": existing_user.id,
        "username": existing_user.username,
        "email": existing_user.email,
        "age": existing_user.age,
        "phone": existing_user.phone,
        "domain": existing_user.domain,
        "role": existing_user.role
    }
