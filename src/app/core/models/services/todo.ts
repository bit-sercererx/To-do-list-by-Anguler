import { Injectable } from '@angular/core';
import { ToDoInterface } from '../todo.model';
import { title } from '@primeuix/themes/aura/card';

@Injectable({
  providedIn: 'root'
})
export class Todo {

 private toDataList:ToDoInterface[]=[
{
  title:"First Task",
  id:"1",
  isCompleted:false,
  createdAt:new Date()
} ]


 getAll():ToDoInterface[]{
  return this.toDataList;
 }
  add(title:string):void{
    const newToDo:ToDoInterface={
      id:Math.random().toString(36).substring(2),
      title,
      isCompleted:false,
      createdAt:new Date()
    };
    this.toDataList.push(newToDo);
  }

  remove(id:string):void{
    this.toDataList=this.toDataList.filter(todo=>todo.id!==id);
  }

  toggleCompletion(id:string):void{
    const todo=this.toDataList.find(todo=>todo.id===id)
    if(todo){
      todo.isCompleted=!todo.isCompleted;
    }

  }
  edit(id:string, title:string):void{
    const todo=this.toDataList.find(todo=>todo.id===id)
    if(todo){
      todo.title=title;
    }
  }

}
