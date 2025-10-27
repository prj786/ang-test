import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Posts } from './posts';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [CommonModule],
  imports: [FormsModule],
})
export class App {
  postService = inject(Posts);
  activatedRoute = inject(ActivatedRoute);

  posts: any;
  post: any;
  email: any;
  comment: any;
  loading = true;

  constructor() {
    this.postService.posts().subscribe((posts) => {
      this.loading = false;
      this.posts = posts;
    });
  }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.loading = true;
        this.postService.post(id).subscribe((post) => {
          this.post = post;
          this.postService.comments(id).subscribe((comments) => {
            this.post.comments = comments;
            this.loading = false;
          });
        });
      }
    });
  }

  exportPosts() {
    const blob = new Blob(['File'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'posts.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  search(event: any) {
    const query = event.target.value;
    if (!query) {
      this.postService.posts().subscribe((posts) => {
        this.posts = posts;
      });
    } else {
      this.posts = this.posts.filter((post: any) => post.title.includes(query));
    }
  }

  addComment() {
    this.postService
      .create({ email: this.email, comment: this.comment }, this.post.id)
      .subscribe((comment) => {
        this.post.comments.push(comment);
      });
  }

  selectPost(post: any) {
    window.location.href = window.location.href + `?id=${post.id}`;
  }

  removeComment(id: any) {
    this.postService.delete(id).subscribe(() => {
      this.post.comments.slice();
    });
  }
}
