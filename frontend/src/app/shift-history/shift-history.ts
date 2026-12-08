import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shift } from '../shift';

@Component({
    selector: 'app-shift-history',
    imports: [RouterLink],
    templateUrl: './shift-history.html',
    styleUrl: './shift-history.css',
})
export class ShiftHistory implements OnInit {

    shifts = signal<any[]>([]);
    message = signal('');

    constructor(private shift: Shift) {}

    // Loads saved shifts when the page opens
    ngOnInit() {
        this.getShifts();
    }

    // Retrieves shifts from the backend
    getShifts() {
        this.shift.getShifts().subscribe({
            next: (data) => {
                this.shifts.set(data);
                this.message.set(
                    data.length === 0 ? 'No saved shifts' : ''
                );
            },
            error: (err) => {
                this.message.set(
                    err.error?.message || 'Error retrieving shifts'
                );
            }
        });
    }

    // Calculates the hours worked for a shift
    getHours(shift: any) {
        let start = shift.startTime.split(':');
        let end = shift.endTime.split(':');

        let startMinutes = Number(start[0]) * 60 + Number(start[1]);
        let endMinutes = Number(end[0]) * 60 + Number(end[1]);

        // Handles overnight shifts
        if (endMinutes < startMinutes) {
            endMinutes = endMinutes + 1440;
        }

        return (endMinutes - startMinutes) / 60;
    }

    // Calculates the estimated pay for a shift
    getPay(shift: any) {
        return this.getHours(shift) * shift.hourlyWage;
    }

    // Calculates the total hours worked
    getTotalHours() {
        let total = 0;

        for (let shift of this.shifts()) {
            total = total + this.getHours(shift);
        }

        return total;
    }

    // Calculates the total estimated earnings
    getTotalPay() {
        let total = 0;

        for (let shift of this.shifts()) {
            total = total + this.getPay(shift);
        }

        return total;
    }

    // Deletes the selected shift
    deleteShift(id: string) {
        if (confirm('Are you sure you want to delete this shift?')) {
            this.shift.deleteShift(id).subscribe({
                next: () => {
                    this.getShifts();
                },
                error: (err) => {
                    this.message.set(
                        err.error?.message || 'Error deleting shift'
                    );
                }
            });
        }
    }
}