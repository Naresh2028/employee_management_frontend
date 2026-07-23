import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { organizationResponse } from '../models/organization/organizationResponse';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { organizationRequest } from '../models/organization/organizationRequest';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrganizationService {
  private url: string = `${environment.apiUrl}/Organization`;

  constructor(private http: HttpClient) {}

  getAllOrg(): Observable<organizationResponse[]> {
    return this.http.get<organizationResponse[]>(`${this.url}`).pipe(
      map((orgs) =>
        orgs.map((o) => ({
          ...o,
          name: o.name.toUpperCase(),
        })),
      ),

      catchError((error) => {
        console.error(error);
        return of([]);
      }),
    );
  }

  getOrgById(id: number): Observable<organizationResponse> {
    return this.http.get<organizationResponse>(`${this.url}/${id}`);
  }

  createOrg(request: organizationRequest): Observable<organizationResponse> {
    return this.http.post<organizationResponse>(`${this.url}`, request);
  }

  updateOrg(id: number, request: organizationRequest): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, request);
  }

  deleteOrg(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  searchOrganization(searchText: string): Observable<organizationResponse[]> {

    return this.http.get<organizationResponse[]>(
        `${this.url}/search?name=${searchText}`
    );

}
}
