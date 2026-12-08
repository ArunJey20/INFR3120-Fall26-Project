import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class Shift {

    constructor(private http: HttpClient) {}

    // Retrieves saved shifts
    getShifts() {
        return this.http.get<any[]>('/api/shifts');
    }

    // Adds a new shift
    addShift(shift: any) {
        return this.http.post('/api/shifts', shift);
    }

    // Updates an existing shift
    updateShift(id: string, shift: any) {
        return this.http.put('/api/shifts/' + id, shift);
    }

    // Deletes an existing shift
    deleteShift(id: string) {
        return this.http.delete('/api/shifts/' + id);
    }
}