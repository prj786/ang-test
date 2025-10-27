import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Posts {
  Http = inject(HttpClient);

  posts() {
    return this.Http.get('https://jsonplaceholder.typicode.com/posts');
  }

  post(id: any) {
    return this.Http.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
  }

  create(comment: any, id: any) {
    return this.Http.post(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, comment);
  }

  comments(id: any) {
    return this.Http.get(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
  }

  delete(id: any) {
    return this.Http.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
  }
}
