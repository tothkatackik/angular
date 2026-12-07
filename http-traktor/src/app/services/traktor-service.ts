import { inject, Injectable } from '@angular/core';
import { Observable, ObservedValueOf } from 'rxjs';
import { Traktor, TraktorH } from '../models/traktor.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: "root"
})

export class TraktorService {
    protected readonly http=inject(HttpClient);
    protected readonly apiURL = "http://172.22.1.193/api/v1/tractors"

    traktorok():Observable<Traktor[]> {
        return this.http.get<Traktor[]>(this.apiURL);
    }

    traktorTorles(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiURL}/${id}`);
    }

    beszur(traktor: TraktorH): Observable<void> {
        return this.http.post<void>(this.apiURL, traktor);
    }

    traktorModosit(traktor: Traktor): Observable<void> {
        return this.http.put<void>(this.apiURL, traktor)
    }
}
