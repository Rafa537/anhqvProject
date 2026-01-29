import { Directive, HostListener, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDGritar]'
})
export class DGritarDirective {

  constructor(private el: ElementRef, private renderer: Renderer2){}
  @HostListener('mouseenter') onMouseEnter() {
    this.cambiarColor('red');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.cambiarColor('');
  }

  private cambiarColor(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
  }
}
