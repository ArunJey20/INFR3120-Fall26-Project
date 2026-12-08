import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class Shift {

    private apiUrl = 'https://shifttrack-backend.onrender.com/api/shifts';

    constructor(private http: HttpClient) {}

    // Retrieves saved shifts
    getShifts() {
        return this.http.get<any[]>(this.apiUrl,
            { withCredentials: true });
    }

    // Adds a new shift
    addShift(shift: any) {
        return this.http.post(this.apiUrl, shift,
            { withCredentials: true });
    }

    // Updates an existing shift
    updateShift(id: string, shift: any) {
        return this.http.put(this.apiUrl + '/' + id, shift,
            { withCredentials: true });
    }

    // Deletes an existing shift
    deleteShift(id: string) {
        return this.http.delete(this.apiUrl + '/' + id,
            { withCredentials: true });
    }
}