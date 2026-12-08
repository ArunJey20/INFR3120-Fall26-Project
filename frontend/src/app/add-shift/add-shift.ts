import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Shift } from '../shift';

@Component({
    selector: 'app-add-shift',
    imports: [FormsModule],
    templateUrl: './add-shift.html',
    styleUrl: './add-shift.css',
})
export class AddShift {

    shiftDate = '';
    startTime = '';
    endTime = '';
    hourlyWage = 0;
    message = signal('');

    constructor(private shift: Shift, private router: Router) {}

    // Sends the shift information to the backend
    addShift() {
        var newShift = {
            shiftDate: this.shiftDate,
            startTime: this.startTime,
            endTime: this.endTime,
            hourlyWage: this.hourlyWage
        };

        this.shift.addShift(newShift).subscribe({
            next: () => {
                this.router.navigate(['/shift-history']);
            },
            error: (err) => {
                this.message.set(
                    err.error?.message || 'Error adding shift'
                );
            }
        });
    }
}
