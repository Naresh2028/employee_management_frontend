import { Component, OnInit } from '@angular/core';
import { organizationResponse } from 'src/core/models/organization/organizationResponse';
import { OrganizationService } from 'src/core/services/organization.service';
import { delay, tap, finalize, take, retryWhen } from 'rxjs/operators';

@Component({
  selector: 'app-list-organization',
  templateUrl: './list-organization.component.html',
  styleUrls: ['./list-organization.component.css'],
})
export class ListOrganizationComponent implements OnInit {
  listOrgs: organizationResponse[] = [];
  isLoading: boolean = false;
  hasError: boolean = false;
  errorMessage: string = '';
  retryCount = 0;


  constructor(private orgService: OrganizationService) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.hasError = false;
    this.orgService
      .getAllOrg()
      .pipe(
        finalize(() => (this.isLoading = false)),
        retryWhen((err) =>
          err.pipe(
            tap(() => {
              
              this.errorMessage =
                'The backend is starting (Azure Free Tier). Retrying in 3 seconds...';
            }),
            delay(3000),
            take(1), // Retry only once for Azure Free Tier cold start
          ),
        ),
      )
      .subscribe({
        next: (res) => {
          this.errorMessage = '';
          this.hasError = false;
          this.listOrgs = res;
        },
        error: (err) => {
          console.error(err);
          this.listOrgs = [];

          this.hasError = true;
          this.errorMessage =
            'Unable to load API data, please refresh the browser page';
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
