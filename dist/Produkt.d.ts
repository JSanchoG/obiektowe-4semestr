export declare class Produkt {
    Nazwa: string;
    Cena: number;
    Opis: string;
    Opinie: string[];
    private static products;
    constructor(Nazwa: string, Cena: number, Opis: string, Opinie: string[]);
    dodajProdukt(): void;
    static findProduct(name: string): Produkt | undefined;
    dodajOpinie(opinia: string, userID: number): void;
    static listOpinie(name: string): string[] | undefined;
}
//# sourceMappingURL=Produkt.d.ts.map