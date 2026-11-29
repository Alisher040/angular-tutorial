import { Injectable, signal } from '@angular/core';

@Injectable()
export class Card {

    private _count = signal(0)

    public readonly count = this._count.asReadonly()




    addCard() {
        this._count.update((v) => v + 1);
    }

}
