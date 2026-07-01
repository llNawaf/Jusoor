from pydantic import BaseModel

class CreditRequest(BaseModel):
    company_name: str
    amount: float
    purpose: str
