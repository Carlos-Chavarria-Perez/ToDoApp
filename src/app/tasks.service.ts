import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TasksService {

  pendingTask: { taskName: string; time:any;goal:any;daysremainig:any; isCompleted: boolean }[] = [];
  completedTask: { taskName: string;time:any; isCompleted: boolean }[] = [];

  constructor() { 
    this.getPendingFromLocalStorage()
    this.getcompletedFromLocalStorage()
  }

  savePendingToLocalStorage(){
    let stringJSON= JSON.stringify(this.pendingTask);
    localStorage.setItem('PendingList',stringJSON)

  }
  getPendingFromLocalStorage(){
    let itemsJSONString= localStorage.getItem('PendingList');
    if(itemsJSONString  !=null){
      this.pendingTask=JSON.parse(itemsJSONString)
    }
  }

  savecompletedToLocalStorage(){
    let stringJSON= JSON.stringify(this.completedTask);
    localStorage.setItem('completedList',stringJSON)

  }
  getcompletedFromLocalStorage(){
    let itemsJSONString= localStorage.getItem('completedList');
    if(itemsJSONString  !=null){
      this.completedTask=JSON.parse(itemsJSONString)
    }
  }
}
