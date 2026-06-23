from app.schema.pricing_schema import PriceRequest

def get_price(priceRequest: PriceRequest):
    if priceRequest.zip_code == "75028":
        return {"price": "$1499"}
    elif priceRequest.zip_code == '10001':
        return {"price": "$1699"}
    elif priceRequest.zip_code == '90210':
        return {"price": "$1799"}
    return {"price": None}