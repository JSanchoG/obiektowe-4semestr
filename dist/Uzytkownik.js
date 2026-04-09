export class Uzytkownik {
    id;
    name;
    imie;
    nazwisko;
    email;
    static users = [];
    constructor(id, name, imie, nazwisko, email) {
        this.id = id;
        this.name = name;
        this.imie = imie;
        this.nazwisko = nazwisko;
        this.email = email;
        Uzytkownik.users.push(this);
    }
    static getNameFromID(id) {
        const user = Uzytkownik.users.find(u => u.id === id);
        return user ? user.name : undefined;
    }
}
//# sourceMappingURL=Uzytkownik.js.map