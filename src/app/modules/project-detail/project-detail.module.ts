import { NgModule } from '@angular/core';
import { WorkModule } from '@modules/work';
import { SharedModule } from '@shared';
import { ProjectGalleryComponent } from './components/project-gallery/project-gallery.component';
import { ProjectDetailPageComponent } from './pages/project-detail-page/project-detail-page.component';
import { ProjectDetailRoutingModule } from './project-detail-routing.module';

@NgModule({
  declarations: [ProjectDetailPageComponent, ProjectGalleryComponent],
  imports: [SharedModule, WorkModule, ProjectDetailRoutingModule],
})
export class ProjectDetailModule {}
