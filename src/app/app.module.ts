import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListOrganizationComponent } from './components/list-organization/list-organization.component';
import { OrganizationComponent } from './components/organization/organization.component';
import { ListDepartmentComponent } from './components/list-department/list-department.component';
import { DepartmentComponent } from './components/department/department.component';

@NgModule({
  declarations: [
    AppComponent,
    ListOrganizationComponent,
    OrganizationComponent,
    ListDepartmentComponent,
    DepartmentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
