from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers.auth import router as auth_router
from routers.pages import router as pages_router
from routers.users import router as users_router
from routers.products import router as products_router
import models

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://main--e-commerce-mldn.netlify.app",
        "https://e-commerce-mldn.netlify.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth_router)
app.include_router(pages_router)
app.include_router(users_router)
app.include_router(products_router)


@app.get("/")
def home():
    return {"message": "API is running"}