import { Injectable } from '@angular/core';
import { ProjetPhotos } from '@core/models/projet/projet';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GaleryService {

  private _galery$: BehaviorSubject<ProjetPhotos> = new BehaviorSubject(null);
  private _updatedAlbum$: BehaviorSubject<ProjetPhotos> = new BehaviorSubject(null);
  private _newAlbum$: BehaviorSubject<ProjetPhotos> = new BehaviorSubject(null);
  private _albumToUpdate!: ProjetPhotos;

  constructor() { }

  getGalery(): BehaviorSubject<ProjetPhotos> {
    return this._galery$;
  }

  setGalery(album: ProjetPhotos): void {
    this._galery$.next(album);
  }

  getUpdatedAlbum(): BehaviorSubject<ProjetPhotos> {
    return this._updatedAlbum$;
  }

  setUpdatedAlbum(album: ProjetPhotos): void {
    this._updatedAlbum$.next(album);
  }

  getNewAlbum(): BehaviorSubject<ProjetPhotos> {
    return this._newAlbum$;
  }

  setNewAlbum(album: ProjetPhotos): void {
    this._newAlbum$.next(album);
  }

  getAlbumToUpdate(): ProjetPhotos {
    return this._albumToUpdate;
  }

  setAlbumToUpdate(album: ProjetPhotos): void {
    this._albumToUpdate = album;
  }
}
