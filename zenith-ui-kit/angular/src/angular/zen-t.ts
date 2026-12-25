/* eslint-disable @angular-eslint/directive-selector */
/* eslint-disable @angular-eslint/no-input-rename */
import { Directive, ElementRef, Input, OnChanges, OnDestroy, OnInit, inject } from '@angular/core';
import { ZenI18n } from '@zenith/ui-elements/i18n';

@Directive({
  selector: '[zen-t]',
  standalone: true,
})
export class ZenTDirective implements OnInit, OnChanges, OnDestroy {
  private el = inject(ElementRef);
  private unsubscribe?: () => void;

  @Input('zen-t') key = '';
  @Input('zen-t-name') name: string | number | undefined;
  @Input('zen-t-count') count: number | undefined;
  @Input('zen-t-params') params: Record<string, string | number> = {};

  constructor() {
    this.unsubscribe = ZenI18n.localeSignal.subscribe(() => this.translate());
  }

  ngOnInit() {
    this.translate();
  }

  ngOnChanges() {
    this.translate();
  }

  ngOnDestroy() {
    this.unsubscribe?.();
    this.unsubscribe = undefined;
  }

  private translate() {
    if (!this.key) return;

    const mergedParams: Record<string, string | number> = { ...this.params };
    if (this.name !== undefined) mergedParams['name'] = this.name;
    if (this.count !== undefined) mergedParams['count'] = this.count;

    this.el.nativeElement.textContent = ZenI18n.t(this.key, mergedParams);
  }
}
export default ZenTDirective;
