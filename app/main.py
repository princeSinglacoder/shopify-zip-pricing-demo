from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.router.pricing import router as pricing_router

app = FastAPI()

# Enable CORS so that Shopify storefront (on a different domain) can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pricing_router)