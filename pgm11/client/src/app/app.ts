import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './app.html'
})
export class App {
  task = '';
  tasks: any[] = [];
  url = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {
    this.load();
  }

  load() {
    this.http.get<any[]>(this.url).subscribe(data => this.tasks = data);
  }

  add() {
  if (!this.task.trim()) return;

  this.http.post<any>(this.url, {name: this.task}).subscribe(data => {
    this.tasks.push(data);
    this.task = '';
  });
}

  delete(id: string) {
    this.http.delete(this.url + '/' + id).subscribe(() => this.load());
  }
}