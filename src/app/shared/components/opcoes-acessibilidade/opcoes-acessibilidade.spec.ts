import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpcoesAcessibilidade } from './opcoes-acessibilidade';

describe('OpcoesAcessibilidade', () => {
  let component: OpcoesAcessibilidade;
  let fixture: ComponentFixture<OpcoesAcessibilidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpcoesAcessibilidade],
    }).compileComponents();

    fixture = TestBed.createComponent(OpcoesAcessibilidade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
