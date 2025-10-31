import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Task {
  text: string;
  date: string;
  done: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class TodoComponent {
  tasks: Task[] = [];
  newTask = '';
  newDate: string = '';
  minDate: string;


  constructor() {
    this.minDate = this.getTodayDateISO();
    this.loadTasks();
  }

  getTodayDateISO(): string {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }

  addTask() {
    if (!this.newTask.trim()) {
      return;
    }

    let taskDate = this.newDate;


    if (!taskDate) {
      taskDate = this.minDate;
    }


    if (taskDate < this.minDate) {
      alert('incorrect date');
      return;
    }

    this.tasks.push({
      text: this.newTask.trim(),
      date: taskDate,
      done: false,
    });

    this.newTask = '';
    this.newDate = '';
    this.saveTasks();
  }


  // addTask() {
  //   const text = this.newTask.trim();
  //   if (text) {
  //     const now = new Date();
  //     const formatted = now.toLocaleString('ru-RU', {
  //       day: '2-digit',
  //       month: '2-digit',
  //       year: 'numeric',
  //       hour: '2-digit',
  //       minute: '2-digit',
  //     });

  //     this.tasks.push({
  //       text,
  //       date: formatted,
  //       done: false
  //     });

  //     this.newTask = '';
  //     this.saveTasks();
  //   }
  // }

  toggleDone(index: number) {
    this.tasks[index].done = !this.tasks[index].done;
    this.saveTasks();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) this.tasks = JSON.parse(data);
  }

  ngOnInit() {
    this.loadTasks();
  }
}
