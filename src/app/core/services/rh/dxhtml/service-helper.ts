export function HandleError(error: any): Promise<any>{
	return Promise.reject(error);
}
