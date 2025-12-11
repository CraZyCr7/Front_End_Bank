import { Component, OnInit } from '@angular/core';
import { BeneficiaryService } from '../beneficiary.service';

@Component({
  selector: 'app-beneficiary-list',
  templateUrl: './beneficiary-list.component.html',
})
export class BeneficiaryListComponent implements OnInit {

  beneficiaries: any[] = [];
  loading = true;
  error = null;

  constructor(private benService: BeneficiaryService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.benService.listMyBeneficiaries().subscribe({
      next: (res: any) => {
        this.beneficiaries = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to load beneficiaries';
        this.loading = false;
      }
    });
  }

  confirmDelete(id: number) {
    if (!confirm('Are you sure you want to delete this beneficiary?')) return;

    this.benService.delete(id).subscribe({
      next: () => this.load(),
      error: () => alert("Unable to delete beneficiary.")
    });
  }
}
