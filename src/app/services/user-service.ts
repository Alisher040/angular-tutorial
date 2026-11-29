import { inject, Injectable, Service } from '@angular/core';

@Injectable()
export class UserService {

    getUsers() {
        return [
            {
                id: 1,
                name: 'Алексей'
            }
        ]
    }

}
