import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { departmentResponse } from 'src/core/models/department/departmentResponse';
import { DepartmentService } from 'src/core/services/department.service';

@Component({
  selector: 'app-list-department',
  templateUrl: './list-department.component.html',
  styleUrls: ['./list-department.component.css'],
})
export class ListDepartmentComponent implements OnInit {
  listDepartments: departmentResponse[] = [];
  errorMessage: string = '';
  orgId!: number;

  constructor(
    private departmentService: DepartmentService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.orgId = Number(this.route.snapshot.paramMap.get('orgId'));
    console.log(this.orgId)
    this.getAll(this.orgId);
  }

  getAll(orgId:number): void {
    this.departmentService.getAll(orgId).subscribe({
      next: (res) => {
        this.listDepartments = res;
      },
      error: (err) => {
        console.error(err);
        alert('Something went wrong');
      },
    });
  }

  toggleStatus(dept: departmentResponse): void {
    this.departmentService.updateStatus(dept.id, !dept.isActive).subscribe({
      next: () => this.getAll(this.orgId),
      error: (err) => {
        console.error(err);
        alert('Something went wrong');
      },
    });
  }
}
