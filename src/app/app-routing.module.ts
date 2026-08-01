import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DepartmentComponent } from './components/department/department.component';
import { ListDepartmentComponent } from './components/list-department/list-department.component';
import { ListOrganizationComponent } from './components/list-organization/list-organization.component';
import { OrganizationComponent } from './components/organization/organization.component';

const routes: Routes = [
  {path:'organizations',component:ListOrganizationComponent},
  {path:'organizations/new',component:OrganizationComponent},
  {path:'organizations/edit/:id',component:OrganizationComponent},

  //Departmemt
  {path:'department/:orgId/new',component:DepartmentComponent},
  {path:'department/:orgId/edit/:id',component:DepartmentComponent},
  {path:'departments/:orgId',component:ListDepartmentComponent}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
