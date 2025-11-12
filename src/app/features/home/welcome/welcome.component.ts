import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { from, of } from 'rxjs';
import { mergeMap, concatMap, map, toArray, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss']
})
export class WelcomeComponent implements OnInit {
  mergeResults: any[] = [];
  concatResults: any[] = [];
  loadingMerge = false;
  loadingConcat = false;
  errorMerge: any = null;
  errorConcat: any = null;
  total = 0;

  // Using jsonplaceholder users endpoint
  private usersUrl = 'https://jsonplaceholder.typicode.com/users';
  private isBrowser = false;

  constructor(
    private api: ApiService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    // Avoid making external HTTP requests during server-side rendering.
    if (this.isBrowser) {
      this.refreshAll();
    } else {
      // Server-side: don't call external APIs — leave initial state empty so render completes quickly.
      this.total = 0;
      this.mergeResults = [];
      this.concatResults = [];
    }
  }

  refreshAll(): void {
    // guard to ensure calls only happen in browser (prevents SSR timeouts)
    if (!this.isBrowser) {
      return;
    }
    this.loadMergeMap();
    this.loadConcatMap();
  }

  // Parallel detail fetch (mergeMap)
  loadMergeMap(): void {
    this.loadingMerge = true;
    this.errorMerge = null;
    this.api.get<any[]>(this.usersUrl)
      .pipe(
        mergeMap(users => {
          this.total = users?.length ?? 0;
          return from(users || []);
        }),
        mergeMap(user =>
          // call per-user detail (same endpoint but demonstrates per-item calls)
          this.api.get<any>(`${this.usersUrl}/${user.id}`).pipe(
            map(details => ({ ...user, details })),
            catchError(err => of({ ...user, details: null, _error: err }))
          )
        ),
        toArray()
      )
      .subscribe({
        next: res => {
          this.mergeResults = res;
          this.loadingMerge = false;
        },
        error: err => {
          this.errorMerge = err;
          this.loadingMerge = false;
        }
      });
  }

  // Sequential detail fetch (concatMap)
  loadConcatMap(): void {
    this.loadingConcat = true;
    this.errorConcat = null;
    this.api.get<any[]>(this.usersUrl)
      .pipe(
        concatMap(users => {
          this.total = users?.length ?? 0;
          return from(users || []);
        }),
        concatMap(user =>
          this.api.get<any>(`${this.usersUrl}/${user.id}`).pipe(
            map(details => ({ ...user, details })),
            catchError(err => of({ ...user, details: null, _error: err }))
          )
        ),
        toArray()
      )
      .subscribe({
        next: res => {
          this.concatResults = res;
          this.loadingConcat = false;
        },
        error: err => {
          this.errorConcat = err;
          this.loadingConcat = false;
        }
      });
  }
}
