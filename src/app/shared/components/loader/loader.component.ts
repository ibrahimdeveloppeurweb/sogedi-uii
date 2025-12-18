import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit {
  disallowLoading: boolean = false;
  isLoading: boolean = false;
  text = 'Chargement en cours...';

  constructor(private emitter: EmitterService, private cdr: ChangeDetectorRef) {
    this.emitter.on('LOADING_START', (data: any) => {
      if (this.isLoading) {
        return;
      }
      if (this.disallowLoading) {
        this.disallowLoading = false;
        return;
      }
      this.isLoading = true;
      if (data.payload.hasOwnProperty('text')) {
        if (data.payload.text) {
          this.text = data.payload.text ? data.payload.text : 'Chargement en cours...';
        }
      }

      // Forcer la détection des changements après modification
      this.cdr.detectChanges();
    });

    this.emitter.on('DISALLOW_LOADING', () => {
      this.disallowLoading = true;
      this.cdr.detectChanges();  // Forcer la détection des changements ici aussi
    });

    this.emitter.on('LOADING_STOP', (data: any) => {
      this.isLoading = false;
      this.text = 'Chargement en cours...';
      this.cdr.detectChanges();  // Forcer la détection des changements
    });
  }

  ngOnInit(): void {}
}
