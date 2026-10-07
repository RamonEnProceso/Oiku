import type { Lan } from "../../../../models/Lan"
import { useLanContext } from "../../../shared/data/lanContext";

type BillTranslationKey = "editBill"|"description"|"amount"|"date"|"category"|"subcategory"|"account"|"saving"|"save"|"noAccount";

const billTranslations : Record<Lan, Record<BillTranslationKey, string>> = {
    "ES":{
        "editBill": "Editar gasto",
        "description": "Descripción",
        "amount": "Monto",
        "date": "Fecha",
        "category": "Categoría",
        "subcategory": "Subcategoría",
        "account": "Cuenta",
        "saving": "Guardando...",
        "save": "Guardar",
        "noAccount": "Sin cuenta"
    },
    "EN":{
        "editBill":"Edit bill",
        "description":"Description",
        "amount": "Amount",
        "date": "Date",
        "category": "Category",
        "subcategory": "Subcategory",
        "account": "Account",
        "saving": "Saving...",
        "save": "Save",
        "noAccount": "No account"
    }
}

export const billTranslator = (key:BillTranslationKey) =>{
    const lan = useLanContext().lan;
    return billTranslations[lan][key]
}