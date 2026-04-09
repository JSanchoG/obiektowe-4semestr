export declare class Uzytkownik {
    id: number;
    name: string;
    imie: string;
    nazwisko: string;
    email: string;
    private static users;
    constructor(id: number, name: string, imie: string, nazwisko: string, email: string);
    static getNameFromID(id: number): string | undefined;
}
//# sourceMappingURL=Uzytkownik.d.ts.map