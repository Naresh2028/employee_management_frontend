import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { createDepartmentRequest } from '../models/department/createDepartmentRequest';
import { departmentResponse } from '../models/department/departmentResponse';
import { updateDepartmentRequest } from '../models/department/updateDepartmentRequest';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  private url = `${environment.apiUrl}/organizations/Department`;

  constructor(private http: HttpClient) { }

  getAll(orgId:number): Observable<departmentResponse[]> {
    const params = new HttpParams().set('orgId',orgId.toString());
    
    return this.http.get<departmentResponse[]>(`${this.url}`,{params});
  }

  getById(id:number): Observable<departmentResponse> {
    return this.http.get<departmentResponse>(`${this.url}/${id}`);
  }

  create(request: createDepartmentRequest): Observable<departmentResponse> {
    return this.http.post<departmentResponse>(this.url, request);
  }

  update(id: number, request: updateDepartmentRequest): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, request);
  }

  updateStatus(id: number, status: boolean): Observable<void> {
    const params = new HttpParams().set('status', status);
    return this.http.put<void>(`${this.url}/${id}/status`, {}, { params });
  }
}
