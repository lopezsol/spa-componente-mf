import { bootstrapApplication } from '@angular/platform-browser';
import { singleSpaAngular } from 'single-spa-angular';
import { NgZone } from '@angular/core';
import { ComponenteComponent } from './app/components/componente/componente.component';
import { appConfig } from './app/app.config';


const lifecycles = singleSpaAngular({
  bootstrapFunction: () => bootstrapApplication(ComponenteComponent, appConfig), //Componente a importar
  template: '<app-componente></app-componente>', //selector de cada componente
  NgZone: NgZone,
});


export const { bootstrap, mount, unmount } = lifecycles;