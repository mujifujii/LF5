export interface Kunde {
  id?: number;
  vorname: string;
  nachname: string;
  strasse: string;
  hausnummer: string;
  plz: string;
}

export interface Produkt {
  id?: number;
  name: string;
  preis: number;
}
