import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from './icon';
@Component({
  selector: 'app-brand',
  imports: [Icon],
  template:
    '<span class="mark"><app-icon name="home" /></span><span><strong>Campiña Gastos</strong><small>Cuentas claras en casa</small></span>',
  styles:
    ':host{display:flex;align-items:center;gap:12px;color:var(--brand-title-color,var(--brand-green))}.mark{display:grid;place-items:center;width:44px;height:44px;background:var(--brand-mark-bg,var(--brand-green));color:var(--brand-mark-color,var(--brand-cream));border-radius:14px;box-shadow:0 4px 12px rgba(15,61,58,.18)}strong{display:block;font-size:19px;font-weight:700;letter-spacing:-.03em;line-height:1.15}small{display:block;font-size:11px;color:var(--brand-subtitle-color,var(--text-secondary));margin-top:3px}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Brand {}
