import {ComponentFixture, TestBed} from '@angular/core/testing';
import {LabeledTextComponent} from './labeled-text.component';
import {ComponentRef} from '@angular/core';

describe('LabeledTextComponent', () => {
  let component: LabeledTextComponent;
  let componentRef: ComponentRef<LabeledTextComponent>;
  let fixture: ComponentFixture<LabeledTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabeledTextComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LabeledTextComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('label', 'test-label');
    componentRef.setInput('text', 'test-text');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
