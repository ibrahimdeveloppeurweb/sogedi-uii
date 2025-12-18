import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class IndexedDbService {
  private db: IDBDatabase;
  private name = 'datas';
  data: any;
  datas: any[];

  constructor(private http: HttpClient) {}

  initDb() {
    const request = window.indexedDB.open('sig-db', 1);

    request.onerror = (event) => {
      console.error('Error opening indexedDB', event);
    };

    request.onsuccess = (event) => {
      // @ts-ignore
      this.db = event.target.result;
      console.log('IndexedDB opened successfully');
    };

    request.onupgradeneeded = (event) => {
      // @ts-ignore
      this.db = event.target.result;
      const table = this.db.createObjectStore(this.name, { autoIncrement : true });
      table.createIndex('token', 'token', { unique: false });
      table.createIndex('isFirstUser', 'isFirstUser', { unique: false });
      table.createIndex('role', 'role', { unique: false });
      table.createIndex('nom', 'nom', { unique: false });
      table.createIndex('photo', 'photo', { unique: false });
      table.createIndex('signature', 'signature', { unique: false });
      table.createIndex('profile', 'profile', { unique: false });
      table.createIndex('refreshToken', 'refreshToken', { unique: false });
      table.createIndex('uuid', 'uuid', { unique: false });
      table.createIndex('tiers', 'tiers', { unique: false });
      table.createIndex('agent', 'agent', { unique: false });
      table.createIndex('contact', 'contact', { unique: false });
      table.createIndex('email', 'email', { unique: false });
      table.createIndex('fonction', 'fonction', { unique: false });
      table.createIndex('type', 'type', { unique: false });
      table.createIndex('sexe', 'sexe', { unique: false });
      table.createIndex('permissions', 'permissions', { unique: false });
      table.createIndex('validateurToken', 'validateurToken', { unique: false });
      console.log(this.db);
    };
  }

  addData(data: any) {
    const transaction = this.db.transaction([this.name], 'readwrite');
    const table = transaction.objectStore(this.name);
    const request = table.put(data);

    request.onerror = (event) => {
      console.error('Error adding data to indexedDB', event);
    };

    request.onsuccess = (event) => {
      // console.log('Data added to indexedDB', event);
    };
  }

  getData(id: any) {
    const transaction = this.db.transaction([this.name], 'readonly');
    const table = transaction.objectStore(this.name);
    const request = table.get(id);

    request.onerror = (event) => {
      console.error('Error getting data from indexedDB', event);
    };

    request.onsuccess = (event) => {
      this.data = request.result;
      // console.log('Data retrieved from indexedDB', request.result);
    };
  }

  getAllData() {
    const transaction = this.db.transaction([this.name], 'readonly');
    const table = transaction.objectStore(this.name);
    const request = table.getAll();

    request.onerror = (event) => {
      console.error('Error getting data from indexedDB', event);
    };

    request.onsuccess = (event) => {
      this.datas = request.result;
      // console.log('Data retrieved from indexedDB', request.result);
    };
  }
}
