import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${API_URL}/login`, { email, password }, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  logout(): Observable<any> {
    return this.http.post(`${API_URL}/logout`, {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  getAccountByEmail(email: string): Observable<any> {
    return this.http.get(`${API_URL}/getAccountByEmail?email=${email}`);
  }

  addAccount(email: string, password: string, nip: string): Observable<any> {
    return this.http.post(`${API_URL}/addAccount`, { email, password, nip }, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  addPersonalData(data: any): Observable<any> {
    return this.http.post(`${API_URL}/addPersonalData`, data, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  addClient(companyName: string, nip: string): Observable<any> {
    return this.http.post(`${API_URL}/addClient`, { companyName, nip }, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  getClientByEmail(email: string): Observable<any> {
    return this.http.get(`${API_URL}/getClientByEmail?email=${email}`);
  }

  getAllCarMakes(): Observable<any> {
    return this.http.get(`${API_URL}/getAllCarMakes`);
  }

  getAllCarModels(makeId: number): Observable<any> {
    return this.http.get(`${API_URL}/getAllCarModels/${makeId}`);
  }

  getAllGenerations(modelId: number): Observable<any> {
    return this.http.get(`${API_URL}/getAllGenerations/${modelId}`);
  }

  getSpecimenPart(searchTerm: string): Observable<any> {
    return this.http.get(`${API_URL}/getSpecimenPart/${searchTerm}`);
  }

  getPaymentByIdClient(clientId: number): Observable<any> {
    return this.http.get(`${API_URL}/getPaymentByIdClient/${clientId}`);
  }

  addDetailPayment(idClient: number, idSpecimenPart: number, quantity: number): Observable<any> {
    return this.http.post(`${API_URL}/addDetailPayment?idClient=${idClient}&idSpecimenPart=${idSpecimenPart}&quantity=${quantity}`, {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  deleteDetailPayment(detailPaymentId: number): Observable<any> {
    return this.http.delete(`${API_URL}/deleteDetailPayment/${detailPaymentId}`, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  putDiscountCode(code: string, idPayment: number): Observable<any> {
    return this.http.put(`${API_URL}/putDiscountCode?code=${code}&idPayment=${idPayment}`, {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  confirmPayment(idPayment: number, payMethod: string): Observable<any> {
    return this.http.put(`${API_URL}/confirmPayment?idPayment=${idPayment}&payMethod=${payMethod}`, {}, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  deletePayment(idPayment: number): Observable<any> {
    return this.http.delete(`${API_URL}/deletePayment?idPayment=${idPayment}`, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  getPartTypes(): Observable<any> {
    return this.http.get(`${API_URL}/getPartTypes`);
  }

  getPartsByParams(modelId: number, engineId: number, partTypeId: number): Observable<any> {
    return this.http.get(`${API_URL}/getPartsByParams/${modelId}/${engineId}/${partTypeId}`);
  }

  getEnginesFitsToModel(modelId: number, generationId: number): Observable<any> {
    return this.http.get(`${API_URL}/getEnginesFitsToModel/${modelId}/${generationId}`);
  }

  getClientType(clientId: number): Observable<any> {
    return this.http.get(`${API_URL}/getClientType/${clientId}`);
  }
}
