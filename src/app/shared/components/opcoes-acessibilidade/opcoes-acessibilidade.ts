import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TamanhoFonte, TamanhoFonteService } from '@core/services/tamanho-fonte.service';
import { TemaService } from '@core/services/tema.service';
import { PIcon } from '@primeicons/angular/p-icon';
import { ButtonModule } from 'primeng/button';
import { Popover, PopoverModule } from 'primeng/popover';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TooltipModule } from 'primeng/tooltip';

const primeNgModules = [
  PIcon,
  ButtonModule,
  ToggleSwitchModule,
  TooltipModule,
  PopoverModule,
  SelectButtonModule,
];

@Component({
  selector: 'app-opcoes-acessibilidade',
  imports: [FormsModule, ...primeNgModules],
  templateUrl: './opcoes-acessibilidade.html'
})
export class OpcoesAcessibilidade {
  temaService = inject(TemaService);
  tamanhoFonteService = inject(TamanhoFonteService);

  popoverTamanhoFonte = viewChild<Popover>('popoverTamanhoFonte');
  popoverTamanhoFonteAberto = signal(false);

  rotuloTamanhoFonte(): string {
    const atual = this.tamanhoFonteService.opcoes.find(
      (opcao) => opcao.valor === this.tamanhoFonteService.tamanhoFonte(),
    );
    return `Tamanho da letra. Atual: ${atual?.rotulo ?? 'Padrão'}`;
  }

  abrirTamanhoFonte(event: Event) {
    this.popoverTamanhoFonte()?.toggle(event);
  }

  definirTamanhoFonte(valor: TamanhoFonte) {
    this.tamanhoFonteService.definir(valor);
  }
}
