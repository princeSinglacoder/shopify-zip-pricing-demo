from pydantic import BaseModel

class PriceRequest(BaseModel):
    product_id: str
    zip_code: str