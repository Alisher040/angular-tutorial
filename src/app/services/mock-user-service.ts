import { Injectable, Service } from '@angular/core';

@Injectable()
export class MockUserService {

    getUsers() {
        return [
            {
                id: 1,
                name: 'Тестовые данные'
            }
        ]
    }
}
