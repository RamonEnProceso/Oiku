import type { Lan } from "../../../../models/Lan"
import { useLanContext } from "../../../shared/data/lanContext";

type BillTranslationKey = "editBill";

const billTranslations : Record<Lan, Record<BillTranslationKey, string>> = {
    "ES":{
        "editBill": "Editar gasto"
    },
    "EN":{
        "editBill":"Edit bill",
    }
}

export const billTranslator = (key:BillTranslationKey) =>{
    const lan = useLanContext().lan;
    return billTranslations[lan][key]
}