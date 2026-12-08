import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditShift } from './edit-shift';

describe('EditShift', () => {
  let component: EditShift;
  let fixture: ComponentFixture<EditShift>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditShift],
    }).compileComponents();

    fixture = TestBed.createComponent(EditShift);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
