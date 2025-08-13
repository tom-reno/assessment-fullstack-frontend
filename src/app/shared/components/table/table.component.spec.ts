import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TableComponent} from './table.component';
import {ComponentRef} from '@angular/core';
import {TableHeaderOptions} from './table.options';

describe('TableComponent', () => {
  let component: TableComponent<any>;
  let componentRef: ComponentRef<TableComponent<any>>;
  let fixture: ComponentFixture<TableComponent<any>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('headerOptions', {text: 'option'} as TableHeaderOptions);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
