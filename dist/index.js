import { Uzytkownik } from "./Uzytkownik.js";
import { Produkt } from "./Produkt.js";
class Shop {
    name;
    constructor(name) {
        this.name = name;
    }
    welcome() {
        console.log(`Welcome to ${this.name}!`);
    }
}
const user = new Uzytkownik(1, "jk67", "Jan", "Kowalski", "example@gmail.com");
// console.log(Uzytkownik.getNameFromID(1));
const newProduct = new Produkt("Product 1", 10, "Description 1", []);
newProduct.dodajProdukt();
console.log(Produkt.findProduct("Product 1"));
// console.log(`User ID: ${user.id}`);
//# sourceMappingURL=index.js.map