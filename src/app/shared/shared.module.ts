import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './material.module';
import { ConfirmDialogComponent } from './confirm-dialog.component';

@NgModule({
  imports: [CommonModule],
  declarations: [ConfirmDialogComponent],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, MaterialModule, ConfirmDialogComponent]
})
export class SharedModule {}