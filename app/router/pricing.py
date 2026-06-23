from sys import prefix
from fastapi import APIRouter
from app.schema.pricing_schema import PriceRequest
from app.services.pricing_services import get_price

router = APIRouter(prefix="/api")

@router.post("/get-price")
def calculate_price(priceRequest: PriceRequest):
    return get_price(priceRequest)


@router.get("/")
def root():
    return {
        "message": "Shopify ZIP Pricing API is running"
    }