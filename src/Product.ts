import { Uzytkownik } from "./Uzytkownik.js";
import { Money } from "./domain/Money.js";

export class Product {
    private static products: Product[] = [];

    private readonly _id: string;
    private _nazwa: string;
    private _cena: Money;
    private _opis: string;
    private _opinie: string[];

    constructor(nazwa: string, cena: Money, opis: string, opinie: string[]) {
        this._id = crypto.randomUUID();
        this._nazwa = nazwa;
        this._cena = cena;
        this._opis = opis;
        this._opinie = opinie;
    }

    get id(): string { return this._id; }
    get Nazwa(): string { return this._nazwa; }
    get Cena(): Money { return this._cena; }
    get Opis(): string { return this._opis; }
    get Opinie(): string[] { return this._opinie; }

    set Cena(value: Money) {
        // Money constructor already throws if amount < 0
        this._cena = value;
    }

    dodajProdukt() {
        Product.products.push(this);
    }

    static findProduct(name: string): Product | undefined {
        return Product.products.find(p => p.Nazwa === name);
    }

    dodajOpinie(opinia: string, userID: number) {
        this._opinie.push(`User ${Uzytkownik.getNameFromID(userID)}: ${opinia}`);
    }

    static listOpinie(name: string): string[] | undefined {
        return Product.findProduct(name)?.Opinie;
    }
}
