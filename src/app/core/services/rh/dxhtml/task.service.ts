import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {HandleError} from './service-helper';
import { Task } from '@core/models/rh/dxhtml/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private taskUrl = 'api/tasks';

	constructor(private http: HttpClient) {}

  getDqe(): Promise<any>{
    return Promise.resolve([
      // {id: 22, text: "Task #1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 0, level: 0},
            // {id: 2, text: "Task #1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.8, parent: 22, level: 1 },
            // {id: 4, text: "TRAVAUX D'AMENAGELENT #1-1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 2, level: 2 },
            // {id: 5, text: "TRAVAUX DE BITUMAGE #1-1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 2, level: 2 },
            // {id: 3, text: "Task #2", start_date: "2017-04-18 00:00", duration: 3, progress: 0.4}

      {id: 22, text: "Démolition y comprise évacuation à la décharge", unite: '', quantite: '', prix: '', total: 0, parent: 0, level: 0 , start_date: "2017-04-15 00:00"},
      {id: 55, text: "Démolition d'englo creux 15", unite: 'KG', quantite: 3, prix: 2000, total: 6000, parent: 22, level: 1 , start_date: "2017-04-15 00:00"},
      {id: 66, text: "Démolition d'éléments en béton armé", unite: 'CM', quantite: 2, prix: 1000, total: 2000, parent: 22, level: 1 , start_date: "2017-04-15 00:00"},
      {id: 23, text: "Demolition y comprise évacuation", unite: '', quantite: '', prix: '', total: 0, parent: 0, level: 0 , start_date: "2017-04-15 00:00"},
      {id: 59, text: "Démolition d'englo creux 152", unite: 'KG', quantite: 3, prix: 3000, total: 9000, parent: 23, level: 1 , start_date: "2017-04-15 00:00"},
      {id: 69, text: "Démolition d'éléments en Fer", unite: 'CM', quantite: 2, prix: 15000, total: 30000, parent: 23, level: 1 , start_date: "2017-04-15 00:00"},

    ]);
  }








	get(): Promise<any>{
        return Promise.resolve([
			{id: 22, text: "Task #1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 0, level: 0, priority: '1',  color:"red", editable:false},
            {id: 2, text: "Task #1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 22, level: 1 ,  priority: '1'},
            {id: 3, text: "Task #2", start_date: "2017-04-18 00:00", duration: 3, progress: 0.4,  priority: '1' , color:"green"},
            {id: 4, text: "Task #2", start_date: "2017-04-18 00:00", duration: 3, progress: 0.4,  priority: '3', color:"orange", readonly: true}
        ]);
    }
	getDqes(): Promise<any>{
        return Promise.resolve([
			// {id: 22, text: "Task #1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 0, level: 0},
            // {id: 2, text: "Task #1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.8, parent: 22, level: 1 },
            // {id: 4, text: "TRAVAUX D'AMENAGELENT #1-1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 2, level: 2 },
            // {id: 5, text: "TRAVAUX DE BITUMAGE #1-1-1", start_date: "2017-04-15 00:00", duration: 46, progress: 0.6, parent: 2, level: 2 },
            // {id: 3, text: "Task #2", start_date: "2017-04-18 00:00", duration: 3, progress: 0.4}

			{id: 22, text: "Démolition y comprise évacuation à la décharge", unite: '', quantite: '', prix: '', total: 0, parent: 0, level: 0 , start_date: "2017-04-15 00:00"},
			{id: 55, text: "Démolition d'englo creux 15", unite: 'KG', quantite: 3, prix: 2000, total: 6000, parent: 22, level: 1 , start_date: "2017-04-15 00:00"},
			{id: 66, text: "Démolition d'éléments en béton armé", unite: 'CM', quantite: 2, prix: 1000, total: 2000, parent: 22, level: 1 , start_date: "2017-04-15 00:00"},
			{id: 23, text: "Demolition y comprise évacuation", unite: '', quantite: '', prix: '', total: 0, parent: 0, level: 0 , start_date: "2017-04-15 00:00"},
			{id: 59, text: "Démolition d'englo creux 152", unite: 'KG', quantite: 3, prix: 3000, total: 9000, parent: 23, level: 1 , start_date: "2017-04-15 00:00"},
			{id: 69, text: "Démolition d'éléments en Fer", unite: 'CM', quantite: 2, prix: 15000, total: 30000, parent: 23, level: 1 , start_date: "2017-04-15 00:00"},

        ]);
    }

	insert(task: any): Promise<Task> {
		return this.http.post(this.taskUrl, task)
			.toPromise()
			.catch(HandleError);
	}

	update(task: any): Promise<void> {
		return this.http
			.put(`${this.taskUrl}/${task.id}`, task)
			.toPromise()
			.catch(HandleError);
	}

	remove(id: number): Promise<void> {
		return this.http.delete(`${this.taskUrl}/${id}`)
			.toPromise()
			.catch(HandleError);
	}
}
