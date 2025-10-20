import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { GoogleMapsModule } from '@angular/google-maps';
import { RouterOutlet } from "@angular/router";
import { AppComponent } from "./app.component";

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, RouterOutlet, GoogleMapsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
