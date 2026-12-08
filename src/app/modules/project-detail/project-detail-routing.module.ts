import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProjectDetailPageComponent } from './pages/project-detail-page/project-detail-page.component';
import { projectResolver } from './resolvers/project.resolver';

const routes: Routes = [
  {
    path: '',
    component: ProjectDetailPageComponent,
    resolve: { resolved: projectResolver },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectDetailRoutingModule {}
