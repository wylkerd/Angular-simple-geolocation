import { Component, OnInit } from '@angular/core';
import MapOptions = google.maps.MapOptions;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent {
  center: google.maps.LatLngLiteral = { lat: 40.73061, lng: -73.935242 };
  zoom = 12;
  markers = [
    { lat: 40.73061, lng: -73.935242 },
    { lat: 40.74988, lng: -73.968285 }
  ];
  mapOptions: MapOptions = {
    mapTypeId: 'hybrid',
    zoomControl: false,
    scrollwheel: false,
    disableDoubleClickZoom: true,
    maxZoom: 20,
    minZoom: 8,
    zoom: 19
  };
  // Estado da localização
  currentLat?: number;
  currentLng?: number;
  locationStatus: 'idle' | 'loading' | 'success' | 'error' | 'unsupported' = 'idle';
  locationError?: string;

  constructor() {}

  ngOnInit(): void {
    // Tentativa automática ao iniciar; remova se preferir detecção manual
    this.detectCurrentLocation();
  }

  /**
   * Detecta a localização atual do usuário usando a Geolocation API.
   * Atualiza `center`, adiciona um marcador e preenche `currentLat`/`currentLng`.
   * Trata erros e atualiza `locationStatus`/`locationError`.
   */
  detectCurrentLocation(): void {
    if (!('geolocation' in navigator)) {
      this.locationStatus = 'unsupported';
      this.locationError = 'Geolocation não suportada pelo navegador.';
      return;
    }

    this.locationStatus = 'loading';
    this.locationError = undefined;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        this.currentLat = lat;
        this.currentLng = lng;
        // centraliza o mapa na posição atual e adiciona marcador no topo
        this.center = { lat, lng };
        this.markers = [{ lat, lng }, ...this.markers];
        this.locationStatus = 'success';
      },
      (error) => {
        this.locationStatus = 'error';
        // Mensagens simples; para produção, mapeie os códigos de erro adequadamente
        this.locationError = error?.message || 'Erro ao obter localização.';
        console.error('Geolocation error:', error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }
}
