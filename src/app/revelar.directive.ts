import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Faz o elemento surgir quando entra na tela. O movimento fica em styles.scss.
 * O número opcional é a posição na fila, para itens surgirem um depois do outro.
 */
@Directive({
  selector: '[appRevelar]',
  host: { class: 'revelar', '[style.--fila]': 'appRevelar() || 0' },
})
export class RevelarDirective {
  readonly appRevelar = input<number | ''>('');

  constructor() {
    const elemento: HTMLElement = inject(ElementRef).nativeElement;
    const destruir = inject(DestroyRef);

    afterNextRender(() => {
      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (!entrada.isIntersecting) return;
          elemento.classList.add('visto');
          observador.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      observador.observe(elemento);
      destruir.onDestroy(() => observador.disconnect());
    });
  }
}
