import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit, Signal } from '@angular/core';
import { FormBuilder, FormsModule, NgForm } from '@angular/forms';
import { TasksService } from '../tasks.service';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor, NgClass,MatDatepickerModule,MatInputModule,MatFormFieldModule,ReactiveFormsModule,MatButtonModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css',
})
export class TodoListComponent implements OnInit {
  pendingTask: { taskName: string; time: any; goal:any;daysremainig:any; isCompleted: boolean }[] = [];
  completedTask: { taskName: string; time: any; isCompleted: boolean }[] = [];
  isSidePanelVisible: boolean = false;
  timestamp: any;
  currenDate:any;
  daysremainig:any;
  date: any;
  goal:any= new Date()
  month_list = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  editTaskIndex: number | null = null;
  editTaskName: string = '';
  editTaskTime: string = '';

  ngOnInit(): void {
    this.pendingTask = this.taskservice.pendingTask;
    this.completedTask = this.taskservice.completedTask;
    this.getCurrenDate()
    this.deadline()
    
  }

  dpForm;

  constructor(private taskservice: TasksService, private formBuilder: FormBuilder) {
    // Initialize dpForm here
    this.dpForm = this.formBuilder.group({
      goal: []
    });
  }



  openSidePanel() {
    this.isSidePanelVisible = true;
  }
  closeSidePanel() {
    this.isSidePanelVisible = false;
  }

  onSubmit(form: NgForm) {
    this.pendingTask.push({
      taskName: form.controls['task'].value,
      time: this.recordTime(),
      isCompleted: false,
      goal:this.onSelectGoal(),
      daysremainig:this.deadline()
    });
    this.taskservice.savePendingToLocalStorage();
    form.reset();
    this.dpForm.reset()
    location.reload();
    

  }

  onCheck(index: number) {
    const task = this.pendingTask[index];
    task.isCompleted = !task.isCompleted;
    if (task.isCompleted) {
      this.onCompletion(task);
      this.pendingTask.splice(index, 1);
      this.taskservice.savePendingToLocalStorage();
      this.taskservice.savecompletedToLocalStorage();
    }
  }

  onDelete(index: number) {
    this.pendingTask.splice(index, 1);
    this.taskservice.savePendingToLocalStorage();
  }

  onEdit(index: number, taskName: string) {
    this.editTaskIndex = index;
    this.editTaskName = taskName;
    this.editTaskTime=this.recordTime()
  }
  onSave(index: number) {
    if (this.editTaskName.trim()) {
      this.pendingTask[index].taskName = this.editTaskName.trim();
      this.taskservice.savePendingToLocalStorage();
    }if (this.editTaskTime) {
      this.pendingTask[index].time=this.recordTime()  
      this.taskservice.savePendingToLocalStorage()
    }
    this.editTaskIndex = null;
    this.editTaskName = '';
  }

  onCancelEdit() {
    this.editTaskIndex = null;
    this.editTaskName = '';
    this.editTaskTime = '';
  }
  
  clearCompleted(){
    this.completedTask.splice(0)
    this.taskservice.savecompletedToLocalStorage()
  }
  

  onCompletion(task: { taskName: string; time: any; isCompleted: boolean }) {
    this.completedTask.push({
      ...task,
      time: this.recordTime(),
      isCompleted: true,
    });
  }

  backToPending(index:number,task: { taskName: string; time: any;goal:any; isCompleted: boolean }){
    this.pendingTask.push({
      ...task,
      time:this.recordTime(),
      isCompleted:false,
      goal:this.onSelectGoal(),
      daysremainig:''

    })
    this.taskservice.savePendingToLocalStorage()
    this.completedTask.splice(index)
    this.taskservice.savecompletedToLocalStorage()

  }

  getCurrenDate(){
    this.date=new Date()
    let day = this.date.getDate();
    let year= this.date.getFullYear()
    let month = this.month_list[this.date.getMonth()];
    return (this.currenDate=`${month} ${day} ${year}`)
  }

  recordTime() {
    this.date = new Date();
    let day = this.date.getDate();
    let month = this.date.getMonth()+1;
    let year= this.date.getFullYear()
    // let hour = this.date.getHours().toString().padStart(2, '0');
    // let minutes = this.date.getMinutes().toString().padStart(2, '0');
    return (this.timestamp = `${month}/${day}/${year}`);
  }

  onSelectGoal(){

    this.goal= this.dpForm.controls['goal'].value
    let day= this.goal.getDate()
    let month= this.goal.getMonth()+1
    let year= this.goal.getFullYear()

    return(this.goal=`${month}/${day}/${year}` )
  }
  deadline() {
    let one_day = 1000 * 60 * 60 * 24;
    let currentDate = new Date();
  
    this.pendingTask.forEach(pending => {
      let targetDate = new Date(pending.goal); // Ensure 'goal' is a valid Date object or string
  
      // Calculate the time difference in milliseconds
      let timeDifference = targetDate.getTime() - currentDate.getTime();
  
      // Convert to days and round up to ensure fractional days are counted as full days
      let daysRemaining = Math.ceil(timeDifference / one_day);
  
      // Ensure that if there's a positive difference (less than 1 full day but not zero), it counts as 1
      daysRemaining = daysRemaining > 0 ? daysRemaining : 0;
  
      pending.daysremainig = daysRemaining; // Update the property
    });
  }
  
  
  
}
