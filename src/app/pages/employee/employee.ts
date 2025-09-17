import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit {

  @ViewChild('empModal') empModal: ElementRef | undefined;
  employeeList: any[] = [];
  employeeObj: any = {
    "employeeId": 0,
    "firstName": "",
    "lastName": "",
    "email": "",
    "contactNo": "",
    "city": "",
    "address": ""
  }


  http = inject(HttpClient);

  ngOnInit(): void {
    debugger;
    this.getAllEmployee();
  }

  openModal() {
    if (this.empModal) {
      this.empModal.nativeElement.style.display = 'block';
    }
  }
  closeModal() {
    if (this.empModal) {
      this.empModal.nativeElement.style.display = 'none';
    }
  }

  getAllEmployee() {
    this.http.get("https://localhost:7292/api/EmployeeMaster").subscribe((res: any) => {
      this.employeeList = res;
    })
  }
  onSave() {
    this.http.post("https://localhost:7292/api/EmployeeMaster", this.employeeObj).subscribe((res: any) => {
      this.getAllEmployee();
      this.closeModal();
    })
  }
  deleteEmployee(data: any) {
    const isdelete = confirm("Are you sure you want to delete");
    if (isdelete) {
      this.http.delete("https://localhost:7292/api/EmployeeMaster/"+data.employeeId).subscribe((res: any) => {
        this.getAllEmployee();
      })
    }
  }
  editEmployee(data:any){
    this.employeeObj = data;
    this.openModal();
  }
  onUpdate(){
  this.http.put("https://localhost:7292/api/EmployeeMaster/"+this.employeeObj.employeeId , this.employeeObj).subscribe((res: any) => {
        this.getAllEmployee();
        this.closeModal();
  })
  }
}
