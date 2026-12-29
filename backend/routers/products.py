from fastapi import APIRouter ,Depends,HTTPException
from sqlalchemy.orm import Session

from dependencies import get_db,get_current_user
from models import User, Product
from schemas import ProductCreate,ProductResponse,ProductUpdate

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)
def check_admin(current_user: User):
    if (
        current_user.email.lower() != "arun@gmail.com"
        or current_user.role != "admin"
    ):
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )
@router.get("/",response_model = list[ProductResponse])
def get_products( db: Session =Depends(get_db) , current_user: User = Depends(get_current_user)):
    products = db.query(Product).all()

    return products

@router.get("/{product_id}",response_model = ProductResponse)
def get_product( product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product

@router.post("/",response_model = ProductResponse)
def create_product(
    Product: ProductCreate,
    db:Session =Depends(get_db),
    current_user: User =Depends(get_current_user)
):
    check_admin(current_user)
    new_product = Product(**product.model_dump())

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


@router.put("/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product: ProductUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    check_admin(current_user)

    db_product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not db_product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    update_data = product.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    for key, value in update_data.items():
        setattr(db_product, key, value)

    db.commit()
    db.refresh(db_product)

    return db_product

@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    check_admin(current_user)

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.delete(product)
    db.commit()

    return {
        "message": "Product deleted successfully"
    }

    