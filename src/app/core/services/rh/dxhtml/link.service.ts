import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {HandleError} from './service-helper';
import { Link } from '@core/models/rh/dxhtml/link';

@Injectable({
  providedIn: 'root'
})
export class LinkService {
  private linkUrl = 'api/links';

	constructor(private http: HttpClient) {}

	get(): Promise<Link[]> {
        return Promise.resolve([
            {id: 1, source: 2, target: 3, type: "0"}
        ]);
    }

	insert(link: any): Promise<Link> {
		return this.http.post(this.linkUrl, link)
			.toPromise()
			.catch(HandleError);
	}

	update(link: any): Promise<void> {
		return this.http.put(`${this.linkUrl}/${link.id}`, link)
			.toPromise()
			.catch(HandleError);
	}

	remove(id: any): Promise<void> {
		return this.http.delete(`${this.linkUrl}/${id}`)
			.toPromise()
			.catch(HandleError);
	}
}
