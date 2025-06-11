export interface SalesBoosterMarketingAnimation {
    idPoc: string; // Identifier of the point of contact which calls the service
    idPou: string; // Identifier of the point of use which calls the service
    idLng: string; // Identifier of the language
    refDate: Date;
    RefTime: string;
    DaysCount?: number | null;
    listAnimType: string[]; // List of animation types to select. The possible values of this parameter are : MO,PTS,MSG.
    codeCategory: string;
    level?: number | null;
    custIdType?: number | null; // Type of the customer identifier
    custIdValue: string; // Value of the customer identifier(024+CodeClient)
    returnType: number;
    // listProduct: SalesBoostAnimInfosProduct[];
    // listCodeRefRelationType: string[];
    // productMoComparisonType?: number | null;
    // manageMASimulationRequest: ManageMASimulationRequest;
    // idCamp: string;
    // idReason: string;
    // typePtRule?: number | null;
    // triggerType?: number | null;
    // listDynInfo: SaleDynInfoBasket[];
    // idContext?: string | null;
}
