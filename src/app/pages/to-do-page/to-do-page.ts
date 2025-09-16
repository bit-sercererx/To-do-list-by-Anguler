import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Todo } from '../../core/models/services/todo';
import { ToDoInterface } from '../../core/models/todo.model';
import { ToolbarModule } from 'primeng/toolbar';
import { FormsModule } from '@angular/forms';
import { title } from '@primeuix/themes/aura/card';

@Component({
  selector: 'app-to-do-page',
  imports: [ButtonModule ,ToolbarModule,FormsModule],
  templateUrl: './to-do-page.html',
  styleUrl: './to-do-page.scss'
})
export class ToDoPage {
    constructor(private todoService: Todo) {}

  tasks:ToDoInterface[] = [];
  title:string = "";
  isEditing:boolean = false;
  titleEdit:string = "";
  editId:string = "";

  ngOnInit(){
    this.tasks = this.todoService.getAll();
  }
addTask():void{
  if(this.title !== "" && this.title.trim().length > 0)
  this.todoService.add(this.title);
  this.tasks = this.todoService.getAll();
}

deleteTask(id:string):void{
  this.todoService.remove(id);
  this.tasks = this.todoService.getAll();
}
toggleCompletion(id:string):void{
  this.todoService.toggleCompletion(id);
  this.tasks = this.todoService.getAll();

}
  startEdit(task: ToDoInterface): void {
    this.isEditing = true;
    this.editId = task.id;
    this.titleEdit = task.title;
  }
saveTask():void{
  if (this.editId) {
      this.todoService.edit(this.editId , this.titleEdit);
      this.tasks = this.todoService.getAll();
    }
    this.isEditing = false;
    this.editId = '';
    this.titleEdit = '';
}
cancelEdit():void{
  this.isEditing = false;}

}

