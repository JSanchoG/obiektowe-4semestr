import { Uzytkownik } from "./Uzytkownik.js";
export class Produkt {
    Nazwa;
    Cena;
    Opis;
    Opinie;
    static products = [];
    constructor(Nazwa, Cena, Opis, Opinie) {
        this.Nazwa = Nazwa;
        this.Cena = Cena;
        this.Opis = Opis;
        this.Opinie = Opinie;
    }
    dodajProdukt() {
        Produkt.products.push(this);
    }
    static findProduct(name) {
        const product = Produkt.products.find(p => p.Nazwa === name);
        return product;
    }
    dodajOpinie(opinia, userID) {
        this.Opinie.push(`User ${Uzytkownik.getNameFromID(userID)}: ${opinia}`);
    }
    static listOpinie(name) {
        const product = Produkt.findProduct(name);
        return product?.Opinie;
    }
}
//# sourceMappingURL=Produkt.js.map