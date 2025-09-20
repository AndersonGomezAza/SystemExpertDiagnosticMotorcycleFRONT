import { Injectable } from '@angular/core';
import { environment } from '../../env/env';
import { HttpClient} from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.urlBack;

  constructor(private http: HttpClient) {}

  getAll<T>(resource: string) {
    return this.http.get<T[]>(`${this.baseUrl}/${resource}`);
  }

  getById<T>(resource: string, id: string | number) {
    return this.http.get<T>(`${this.baseUrl}/${resource}/${id}`);
  }

  create<T>(resource: string, data: any) {
    return this.http.post<T>(`${this.baseUrl}/${resource}`, data);
  }

  update<T>(resource: string, id: string | number, data: any) {
    return this.http.put<T>(`${this.baseUrl}/${resource}/${id}`, data);
  }

  delete<T>(resource: string, id: string | number) {
    return this.http.delete<T>(`${this.baseUrl}/${resource}/${id}`);
  }
}
