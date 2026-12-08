import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared';
import { ProjectCardComponent } from './components/project-card/project-card.component';
import { ProjectCoverComponent } from './components/project-cover/project-cover.component';
import { WorkSectionComponent } from './components/work-section/work-section.component';

@NgModule({
  declarations: [WorkSectionComponent, ProjectCardComponent, ProjectCoverComponent],
  imports: [SharedModule, RouterModule],
  exports: [WorkSectionComponent, ProjectCoverComponent],
})
export class WorkModule {}
