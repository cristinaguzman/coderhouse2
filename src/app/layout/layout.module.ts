import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';

@NgModule({
  declarations: [SidebarComponent, MainLayoutComponent],
  imports: [SharedModule, RouterModule],
  exports: [MainLayoutComponent]
})
export class LayoutModule {}