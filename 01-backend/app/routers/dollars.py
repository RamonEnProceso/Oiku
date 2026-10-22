from fastapi import APIRouter, Depends, HTTPException
from app.services.dolar.dolar import devolver_dolares, devolver_dolarOficial_venta
from app.crud.bills import get_bills, get_bill, create_bill, update_bill, delete_bill, get_bill_account, get_bill_subcategory, delete_all_bills, get_bills_month, get_bills_year, get_bills_by_range

router = APIRouter(
    prefix="/dollar",
    tags=["Dollar"]
)

@router.get("/")
def get_dollar_route():
    dollar = devolver_dolarOficial_venta()
    
    if dollar == -1:
        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve the official dollar rate"
        )
    
    return dollar

@router.get("/exchanges")
def get_exchanges_route():
    exchanges = devolver_dolares()
    
    if exchanges is None:
        raise HTTPException(
            status_code=404,
            detail="Exchanges can't be scrapped"
        )
    
    return exchanges
