import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { organizationRequest } from 'src/core/models/organization/organizationRequest';
import { organizationResponse } from 'src/core/models/organization/organizationResponse';
import { OrganizationService } from 'src/core/services/organization.service';

@Component({
  selector: 'app-organization',
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.css'],
})
export class OrganizationComponent implements OnInit {
 
  public editMode = false;
  private orgId = 0;

  public errorMessage: string = '';

  constructor(
    private orgService: OrganizationService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.orgId = Number(this.activatedRoute.snapshot.paramMap.get('id'));

    if (this.orgId) {
      this.orgService.getOrgById(this.orgId).subscribe({
        next: (res) => {
          if (res) {
            this.addOrgForm.name = res.name;
            this.editMode = true
          }
        },
        error:(err) => {
              console.error(err);
              alert('Unable to load organization');
        }
      });
    }
  }

  addOrgForm: organizationRequest = {
    name: '',
  };

  createOrganization(form: NgForm) {
    if (form.valid) {

      this.orgService.createOrg(this.addOrgForm).subscribe({
        next: (res) => {
          if (res) {
            alert('Added Successfully');
            form.reset();
          }
          this.navigationToList();
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = err.message;
          alert(`something went wrong! ${this.errorMessage}`);
        },
      });
    }
  }

  updateOrganization(form: NgForm) {
    if (form.valid) {

      this.orgService.updateOrg(this.orgId, this.addOrgForm).subscribe({
        next: (res): void => {
          alert(`Updated Successfully..`);
          this.navigationToList();
        },
       error: (err) => {
        console.error(err);
        this.errorMessage = err.message;
        alert(`Something went wrong! ${this.errorMessage}`);
      }
      });
    }
  }

  navigationToList():void{
    this.router.navigate(['/organizations']);
  }


}
