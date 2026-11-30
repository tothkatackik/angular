import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Bizi, BiziPayload } from '../models/bizonyitvany.model';

@Injectable({
    providedIn: "root"
})
export class Bizonyitvany {
    private readonly http=inject(HttpClient);
    private readonly apiURL="http://172.22.1.193/api/v1/certificates"
    getAll(): Observable<Bizi[]> {
        return this.http.get<Bizi[]>(this.apiURL);
    }
    delete(id:number): Observable<void> {
        return this.http.delete<void>(`${this.apiURL}/${id}`);
    }
    addBizonyitvany(data: BiziPayload): Observable<void> {
        return this.http.post<void>(this.apiURL, data);
    }
}
