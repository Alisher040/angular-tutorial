import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { BehaviorSubject, concatMap, debounceTime, distinctUntilChanged, filter, interval, map, of, Subject, switchMap } from 'rxjs';

@Component({
  imports: [AsyncPipe],
  selector: 'app-rxjs-example',
  styleUrl: './rxjs-example.scss',
  templateUrl: './rxjs-example.html',
})
export class RxjsExample {


  private events$ = new Subject();
  
  users$ = of(['Александ', 'Михаил'])
  // public events$ = this._events$.asObservable();

  behaviorSubject = new BehaviorSubject(5)

  http = inject(HttpClient)
  users = []


  ngOnInit() {
    this.users$.subscribe((data: any) => {
      this.users = data;
    })
    

    // this.behaviorSubject.next(20)

    // this.behaviorSubject.subscribe((v) => {
    //   console.log(v)
    // })



    // of(1, 2, 3, 4, 5).pipe(
    //   switchMap(res => {
    //     return of(res)
    //   })
    // ).subscribe(console.log)
    const id: number = 1255;
    
    this.events$.pipe(
      debounceTime(500),
      concatMap(() => {
        return this.http.get('http://test.com')
      }),
    ).subscribe(console.log)

    // const subscription = interval(1000).subscribe(console.log)

    // of(0, 2, 5, 7).pipe(
    //   filter(sum => sum > 2),
    //   map(sum => sum  * 2)
    // ).subscribe((result) => {
    //   console.log(result)
    // })
    

  

  }

}
