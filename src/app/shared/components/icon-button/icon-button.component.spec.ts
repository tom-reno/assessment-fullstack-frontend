import {ComponentFixture, TestBed} from '@angular/core/testing';
import {IconButtonComponent} from './icon-button.component';
import {ComponentRef} from '@angular/core';
import {fa0} from '@fortawesome/free-solid-svg-icons';

describe('IconButtonComponent', () => {
  let component: IconButtonComponent;
  let componentRef: ComponentRef<IconButtonComponent>;
  let fixture: ComponentFixture<IconButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconButtonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(IconButtonComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('icon', fa0);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
