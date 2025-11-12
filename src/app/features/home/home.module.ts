import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { SupportComponent } from './support/support.component';
// import { MaterialModule } from '../../shared/material.module';
import { ReactiveFormsModule } from '@angular/forms';

import { WelcomeComponent } from './welcome/welcome.component';

@NgModule({
  declarations: [
    HomeComponent,
    AboutComponent,
    SupportComponent,
    WelcomeComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    // MaterialModule,
    ReactiveFormsModule
  ]
})
export class HomeModule { }
