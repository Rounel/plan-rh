import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

const PlanRhPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#fff7f0',
      100: '#ffeadb',
      200: '#ffd2b5',
      300: '#ffb17f',
      400: '#ff8744',
      500: '#f36f21',
      600: '#d9530a',
      700: '#b54008',
      800: '#90340d',
      900: '#762d0e',
      950: '#401404'
    },
    focusRing: {
      width: '3px',
      style: 'solid',
      color: '{primary.400}',
      offset: '2px'
    }
  },
  components: {
    organizationchart: {
      node: {
        background: 'transparent',
        hoverBackground: 'transparent',
        selectedBackground: 'transparent',
        borderColor: 'transparent',
        color: '#101417',
        selectedColor: '#101417',
        hoverColor: '#101417',
        padding: '0',
        borderRadius: '0.6rem',
        fontSize: '1rem',
        fontWeight: '400'
      },
      nodeToggleButton: {
        background: '#101417',
        hoverBackground: '#f36f21',
        borderColor: '#101417',
        color: '#ffffff',
        hoverColor: '#101417',
        size: '1.8rem',
        borderRadius: '0.35rem',
        icon: {
          size: '0.75rem'
        }
      },
      connector: {
        color: '#aeb5ba',
        borderRadius: '0.2rem'
      }
    }
  }
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'top'
      })
    ),
    provideClientHydration(),
    providePrimeNG({
      license: 'eyJpZCI6IjM4NjM2NGNjLTcxZDEtNGRlNi04MzdjLTgwZWIzMDlmMGI4MCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODUxMzI1MDAsImV4cCI6MTgxNjY2ODUwMH0.p_jt_Ds6XDXv64lxlVxU9ZRIX6zeoYauQq1JE_L4hVihTuWvN9TfJEVdIWs27kpPGjw4Gza3JYRGZEP2OdJZDQ',
      theme: {
        preset: PlanRhPreset,
        options: {
          darkModeSelector: '.app-dark'
        }
      },
      ripple: false
    })
  ]
};
