import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Shift } from '../shift';

@Component({
    selector: 'app-edit-shift',
    imports: [FormsModule],
    templateUrl: './edit-shift.html',
    styleUrl: './edit-shift.css',
})
export class EditShift implements OnInit {

    id = '';
    shiftDate = '';
    startTime = '';
    endTime = '';
    hourlyWage = 0;
    message = signal('');
    loaded = signal(false);

    constructor(
        private shift: Shift,
        private route: ActivatedRoute,
        private router: Router
    ) {}

    // Loads the selected shift
    ngOnInit() {
        this.id = this.route.snapshot.paramMap.get('id') || '';

        this.shift.getShifts().subscribe({
            next: (data) => {
                var selected = data.find(item => item._id === this.id);

                if (selected) {
                    this.shiftDate = selected.shiftDate.slice(0, 10);
                    this.startTime = selected.startTime;
                    this.endTime = selected.endTime;
                    this.hourlyWage = selected.hourlyWage;
                    this.loaded.set(true);
                } else {
                    this.message.set('Shift not found');
                }
            },
            error: () => {
                this.message.set('Error loading shift');
            }
        });
    }

    // Updates the selected shift
    updateShift() {
        var updatedShift = {
            shiftDate: this.shiftDate,
            startTime: this.startTime,
            endTime: this.endTime,
            hourlyWage: this.hourlyWage
        };

        this.shift.updateShift(this.id, updatedShift).subscribe({
            next: () => {
                this.router.navigate(['/shift-history']);
            },
            error: (err) => {
                this.message.set(
                    err.error?.message || 'Error updating shift'
                );
            }
        });
    }
}