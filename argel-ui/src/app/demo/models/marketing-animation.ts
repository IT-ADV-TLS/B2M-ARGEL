export interface Context {
    ListContextLines: ContextLine[];
    ListDynInfo: DynInfo[];
}

export interface ContextLinesTypeArt {
    CodeVat: string; // Code of the applied VAT
    IdArt: string; // Identifier of the article
    Quantity: number; // Quantity of the article
    RateVat: number; // Rate of the applied VAT
    UnitNumber: string; // Unit number of the article
    UnitPrice: number; // Unit price of the article
    // PriceUnitCost: number; // Price unit cost of the article
}

export interface ContextLine {
    ContextLinesTypeArt: ContextLinesTypeArt;
    LineType: string;
}

export interface DynInfo {
    CodeDynInfo: string; // Code of the dynamic information
    ValDynInfo: string; // Value of the dynamic information
}

export interface MarketingAnimation {
    idPoc: string;
    idLanguage: string;
    custIdType: number | null;
    custIdValue: string;
    // listAnimationTypes: string[];
    transactionDate: Date;
    transactionTime: string;
    resultContextId: string | null; // Guid is represented as a string in TypeScript
    context: Context;
    // listMoManualToApply: MarketingOperation[];
    // listCouponToApply: Coupon[];
    // listPtUtilToApply: PtRuleUtilization[];
    // codeMoNature: string;
    systemDate: Date;
    // listPtAcqManualToApply: PtRuleAcq[];
    // listMACodeToApply: string[];
    // simulations: string[];
    confirmContext: boolean | null;
    // variousNumber: string;
    // comment: string;
    makeBasket: boolean | null;
    idPou: string;
    basketStatus: string;
    // codeDynInfoEndDateDstr: string;
    // listDebitCentralPieceXCCode: string[];
    // listMoToDeactivate: string[];
    // listPtAcqToDeactivate: string[];
    // getBasketDetail: boolean | null;
    isMomentary: boolean;
}
