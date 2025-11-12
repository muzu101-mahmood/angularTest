import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface Device {
  id: string | number;
  name?: string;
  // ... add other list properties as returned by your OpenAPI list endpoint
}

export interface DeviceDetails extends Device {
  details?: any; // shape returned by details endpoint
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  // Adjust base path to your OpenAPI server
  private base = '/api';
  private isBrowser = true;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  private buildHeaders(token?: string): HttpHeaders {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  // GET list of devices
  getDevices(): Observable<Device[]> {
    const options: {
      headers: HttpHeaders;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.get<Device[]>(`${this.base}/devices`, options);
  }

  // GET device details by id
  getDeviceDetails(id: string | number): Observable<any> {
    const options: {
      headers: HttpHeaders;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.get<any>(`${this.base}/devices/${id}`, options);
  }

  // Generic GET
  get<T>(path: string, token?: string, params?: Record<string, any>): Observable<T> {
    if (!this.isBrowser) {
      // Avoid performing external http on server-side rendering — return quickly.
      return of(null as unknown as T);
    }
    const options: {
      headers: HttpHeaders;
      params?: HttpParams;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(token),
      observe: 'body',
      responseType: 'json'
    };
    if (params) {
      options.params = new HttpParams({ fromObject: params });
    }
    return this.http.get<T>(path, options);
  }

  // Generic POST
  post<T>(path: string, body: any, token?: string, params?: Record<string, any>): Observable<T> {
    if (!this.isBrowser) {
      return of(null as unknown as T);
    }
    const options: {
      headers: HttpHeaders;
      params?: HttpParams;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(token),
      observe: 'body',
      responseType: 'json'
    };
    if (params) {
      options.params = new HttpParams({ fromObject: params });
    }
    return this.http.post<T>(path, body, options);
  }

  // Generic PUT
  put<T>(path: string, body: any, token?: string, params?: Record<string, any>): Observable<T> {
    if (!this.isBrowser) {
      return of(null as unknown as T);
    }
    const options: {
      headers: HttpHeaders;
      params?: HttpParams;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(token),
      observe: 'body',
      responseType: 'json'
    };
    if (params) {
      options.params = new HttpParams({ fromObject: params });
    }
    return this.http.put<T>(path, body, options);
  }

  // Generic DELETE
  delete<T>(path: string, token?: string, params?: Record<string, any>): Observable<T> {
    if (!this.isBrowser) {
      return of(null as unknown as T);
    }
    const options: {
      headers: HttpHeaders;
      params?: HttpParams;
      observe: 'body';
      responseType: 'json';
    } = {
      headers: this.buildHeaders(token),
      observe: 'body',
      responseType: 'json'
    };
    if (params) {
      options.params = new HttpParams({ fromObject: params });
    }
    return this.http.delete<T>(path, options);
  }
}
