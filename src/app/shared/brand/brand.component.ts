import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand',
  imports: [RouterLink],
  template: `
    <a class="brand" routerLink="/" aria-label="Plan RH — retour à l’accueil">
      <span class="brand__mark" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </span>
      <span class="brand__name">PLAN<span>RH</span></span>
      @if (withCaption()) {
        <span class="brand__caption">Pilotage des talents</span>
      }
    </a>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .brand {
      display: grid;
      grid-template-columns: 2.5rem auto;
      align-items: center;
      column-gap: 0.72rem;
      color: inherit;
      text-decoration: none;
    }

    .brand__mark {
      grid-row: 1 / span 2;
      display: flex;
      align-items: end;
      gap: 0.18rem;
      width: 2.5rem;
      height: 2.5rem;
      padding: 0.45rem;
      border-radius: 0.72rem;
      color: var(--color-paper);
      background: var(--color-primary);
    }

    .brand__mark span {
      display: block;
      width: 0.34rem;
      border-radius: 1rem 1rem 0.2rem 0.2rem;
      background: currentColor;
    }

    .brand__mark span:nth-child(1) {
      height: 55%;
    }

    .brand__mark span:nth-child(2) {
      height: 100%;
      background: var(--color-accent);
    }

    .brand__mark span:nth-child(3) {
      height: 72%;
    }

    .brand__name {
      align-self: end;
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    .brand__name span {
      margin-left: 0.15rem;
      color: var(--color-accent);
    }

    .brand__caption {
      align-self: start;
      margin-top: 0.18rem;
      color: var(--color-muted);
      font-size: 0.66rem;
      letter-spacing: 0.04em;
    }
  `
})
export class BrandComponent {
  readonly withCaption = input(true);
}
