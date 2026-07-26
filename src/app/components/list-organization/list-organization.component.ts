import { Component, OnInit } from '@angular/core';
import { organizationResponse } from 'src/core/models/organization/organizationResponse';
import { OrganizationService } from 'src/core/services/organization.service';
import {finalize} from 'rxjs/operators';

@Component({
  selector: 'app-list-organization',
  templateUrl: './list-organization.component.html',
  styleUrls: ['./list-organization.component.css'],
})
export class ListOrganizationComponent implements OnInit {
  listOrgs: organizationResponse[] = [];
  errorMessage: string = '';
  isLoading:boolean = false;
  

  constructor(private orgService: OrganizationService) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    
    this.isLoading = true;

    this.orgService.getAllOrg()
    .pipe(finalize(() => this.isLoading = false ))
    .subscribe({
      next: (res) => {
        this.listOrgs = res;
      },
      error: (err) => {
        alert('Something went wrong');
        console.error(err);
      },
    });
  }

  deleteOrganization(id: number) {
    if (confirm('Are you sure want delete Organization')) {
      this.orgService.deleteOrg(id).subscribe({
        next: () => {
          this.getAll();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = err.message;
          alert(`something went wrong! ${this.errorMessage}`);
        },
      });
    }
  }
}
