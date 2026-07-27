import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { createDepartmentRequest } from 'src/core/models/department/createDepartmentRequest';
import { updateDepartmentRequest } from 'src/core/models/department/updateDepartmentRequest';
import { DepartmentService } from 'src/core/services/department.service';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css'],
})
export class DepartmentComponent implements OnInit {
  public editMode = false;
  public orgId = 0;
  private departmentId = 0;
  public errorMessage = '';
  public hasError = false;

  constructor(
    private departmentService: DepartmentService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.departmentId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.departmentRequest.orgId = Number(
      this.activatedRoute.snapshot.paramMap.get('orgId'),
    );

    this.orgId = this.departmentRequest.orgId;

    if (this.departmentId) {
      this.departmentService.getById(this.orgId,this.departmentId).subscribe({
        next: (res) => {
          this.hasError = false;
          this.errorMessage = '';
          this.departmentRequest.name = res.name;
          this.departmentRequest.headOfDepartment = res.headOfDepartment;

          this.editMode = true;
        },
        error: (err) => {
          this.hasError = true;
          console.error(err);
          this.errorMessage = err.error?.Message ?? "Something went wrong. Please try again.";
        },
      });
    }
  }

  departmentRequest: createDepartmentRequest = {
    name: '',
    headOfDepartment: '',
    orgId: 0,
  };

  createDepartment(form: NgForm): void {
    if (form.valid) {
      this.departmentService.create(this.departmentRequest).subscribe({
        next: () => {
          this.hasError = false;
          this.errorMessage = '';
          alert('Added Successfully');
          this.navigationToList();
          form.reset();
        },
        error: (err) => {
          this.hasError = true;
          console.error(err);
          this.errorMessage = err.error?.Message ?? "Something went wrong. Please try again.";
        },
      });
    }
  }

  updateDepartment(form: NgForm): void {
    if (form.valid) {
      const request: updateDepartmentRequest = {
        name: this.departmentRequest.name,
        headOfDepartment: this.departmentRequest.headOfDepartment,
      };

      this.departmentService.update(this.departmentId, request).subscribe({
        next: () => {
          this.hasError = false;
          this.errorMessage = '';
          alert('Updated Successfully');
          this.navigationToList();
        },
        error: (err) => {
          this.hasError = true;
          console.error(err);
          this.errorMessage = err.error?.Message?? "Something went wrong. Please try again.";
        },
      });
    }
  }

  navigationToList(): void {
    this.router.navigate(['/departments', this.departmentRequest.orgId]);
  }
}
