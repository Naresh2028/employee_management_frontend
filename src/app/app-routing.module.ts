import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListOrganizationComponent } from './components/list-organization/list-organization.component';
import { OrganizationComponent } from './components/organization/organization.component';

const routes: Routes = [
  {path:'organizations',component:ListOrganizationComponent},
  {path:'organizations/new',component:OrganizationComponent},
  {path:'organizations/edit/:id',component:OrganizationComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
