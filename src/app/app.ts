import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';
import { Kunde, Produkt } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  view: 'shop' | 'kunden' | 'admin' = 'shop';

  produkte: Produkt[] = [];
  kunden: Kunde[] = [];

  newProdukt: Produkt = { name: '', preis: 0 };
  newKunde: Kunde = { vorname: '', nachname: '', strasse: '', hausnummer: '', plz: '' };

  dsgvoInfo: string | null = null;
  dsgvoJson: any = null;
  loading = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProdukte();
    this.loadKunden();
  }

  loadProdukte() {
    this.api.getProdukte().subscribe(data => this.produkte = data);
  }

  loadKunden() {
    this.api.getKunden().subscribe(data => this.kunden = data);
  }

  addProdukt() {
    if (this.newProdukt.name && this.newProdukt.preis > 0) {
      this.api.createProdukt(this.newProdukt).subscribe(() => {
        this.loadProdukte();
        this.newProdukt = { name: '', preis: 0 };
      });
    }
  }

  deleteProdukt(id: number | undefined) {
    if (id) {
      this.api.deleteProdukt(id).subscribe(() => this.loadProdukte());
    }
  }

  addKunde() {
    this.api.createKunde(this.newKunde).subscribe(() => {
      this.loadKunden();
      this.newKunde = { vorname: '', nachname: '', strasse: '', hausnummer: '', plz: '' };
    });
  }

  showAuskunft(id: number | undefined) {
    if (!id) return;
    this.loading = true;
    this.api.getDsgvoAuskunft(id).subscribe(text => {
      this.dsgvoInfo = text;
      this.api.getDsgvoAuskunftJson(id).subscribe(json => {
        this.dsgvoJson = json;
        this.loading = false;
      }, () => this.loading = false);
    }, () => this.loading = false);
  }

  anonymisieren(id: number | undefined) {
    if (id && confirm('Sind Sie sicher, dass Sie diesen Kunden anonymisieren möchten?')) {
      this.api.anonymisiereKunde(id).subscribe(() => {
        this.loadKunden();
        this.dsgvoInfo = 'Kunde wurde anonymisiert.';
        this.dsgvoJson = null;
      });
    }
  }

  hardLoeschen(id: number | undefined) {
    if (id && confirm('ACHTUNG: Dies wird das Kundenkonto und ALLE personenbezogenen Daten unwiderruflich löschen. Fortfahren?')) {
      this.api.loescheKunde(id).subscribe(() => {
        this.loadKunden();
        this.dsgvoInfo = 'Kunde und alle Daten wurden endgültig gelöscht.';
        this.dsgvoJson = null;
      });
    }
  }
}
