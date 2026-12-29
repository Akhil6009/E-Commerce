
from pydantic import BaseModel, EmailStr, Field
from pydantic import ConfigDict



class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    phone: str = Field(min_length=10, max_length=20)
    age: int|None = Field(ge=1, le=100)
    domain: str = Field(min_length=2, max_length=255)

class ProfileUpdate(BaseModel):
    username: str | None = None
    email: EmailStr | None = None
    phone: str | None = Field(default=None, min_length=10, max_length=20)
    age: int | None = Field(default=None, ge=1, le=100)
    domain: str | None = Field(default=None, min_length=2, max_length=255)

    model_config = ConfigDict(extra="forbid")
class ProductCreate(BaseModel):
    name:str = Field(...,min_length = 2,max_length = 100)
    description : str | None =None
    price :float | None =Field(default =None, gt=0)
    category :str |None =None

class ProductUpdate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    description: str | None = None
    price: float = Field(..., gt=0)
    category: str

class ProductResponse(BaseModel):
    id: int
    name: str
    description: str | None
    price: float
    category: str

    model_config = ConfigDict(from_attributes=True)

class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    phone: str 
    age: int 
    domain: str 

    class Config:
        from_attributes = True



class RefreshTokenRequest(BaseModel):
    refresh_token: str
