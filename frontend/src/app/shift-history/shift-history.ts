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


