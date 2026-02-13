import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Kunde, Produkt } from './models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Produkte
  getProdukte(): Observable<Produkt[]> {
    return this.http.get<Produkt[]>(`${this.apiUrl}/produkte`);
  }

  createProdukt(produkt: Produkt): Observable<Produkt> {
    return this.http.post<Produkt>(`${this.apiUrl}/produkte`, produkt);
  }

  deleteProdukt(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/produkte/${id}`);
  }

  // Kunden
  getKunden(): Observable<Kunde[]> {
    return this.http.get<Kunde[]>(`${this.apiUrl}/kunden`);
  }

  createKunde(kunde: Kunde): Observable<Kunde> {
    return this.http.post<Kunde>(`${this.apiUrl}/kunden`, kunde);
  }

  updateKunde(id: number, kunde: Kunde): Observable<Kunde> {
    return this.http.put<Kunde>(`${this.apiUrl}/kunden/${id}`, kunde);
  }

  // DSGVO
  getDsgvoAuskunft(id: number): Observable<string> {
    return this.http.get(`${this.apiUrl}/dsgvo/auskunft/${id}`, { responseType: 'text' });
  }

  getDsgvoAuskunftJson(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/dsgvo/auskunft-json/${id}`);
  }

  anonymisiereKunde(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/dsgvo/anonymisieren/${id}`, { responseType: 'text' });
  }

  loescheKunde(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/dsgvo/loeschen/${id}`, { responseType: 'text' });
  }
}
