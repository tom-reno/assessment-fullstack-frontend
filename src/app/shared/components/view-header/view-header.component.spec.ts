import {ComponentFixture, TestBed} from '@angular/core/testing';
import {ViewHeaderComponent} from './view-header.component';
import {ComponentRef} from '@angular/core';

describe('ViewHeaderComponent', () => {
  let component: ViewHeaderComponent;
  let componentRef: ComponentRef<ViewHeaderComponent>;
  let fixture: ComponentFixture<ViewHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewHeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewHeaderComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('titleText', 'test-title');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
