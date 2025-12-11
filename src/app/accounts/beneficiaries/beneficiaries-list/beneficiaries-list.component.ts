import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BeneficiaryService } from '../beneficiary.service';

@Component({
  selector: 'app-beneficiaries-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './beneficiaries-list.component.html',
  styleUrls: ['./beneficiaries-list.component.scss']
})
export class BeneficiariesListComponent implements OnInit {
  beneficiaries: any[] = [];
  loading: boolean = true;
  error: string | null = null;
  showAddForm: boolean = false;
  submitting: boolean = false;
  successMessage: string | null = null;

  newBeneficiary = {
    beneficiaryName: '',
    accountNumber: '',
    bankName: '',
    ifsc: ''
  };

  constructor(
    private benService: BeneficiaryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadBeneficiaries();
  }

  loadBeneficiaries() {
    this.loading = true;
    this.error = null;
    this.benService.listMyBeneficiaries().subscribe({
      next: (res: any) => {
        this.beneficiaries = res || [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Failed to load beneficiaries';
      }
    });
  }

  openAddForm() {
    this.showAddForm = true;
    this.successMessage = null;
    this.resetForm();
  }

  closeAddForm() {
    this.showAddForm = false;
    this.resetForm();
    this.successMessage = null;
  }

  resetForm() {
    this.newBeneficiary = {
      beneficiaryName: '',
      accountNumber: '',
      bankName: '',
      ifsc: ''
    };
  }

  addBeneficiary() {
    if (!this.newBeneficiary.beneficiaryName || !this.newBeneficiary.accountNumber || 
        !this.newBeneficiary.bankName || !this.newBeneficiary.ifsc) {
      this.error = 'All fields are required';
      return;
    }

    this.submitting = true;
    this.error = null;
    this.benService.addBeneficiary(this.newBeneficiary).subscribe({
      next: () => {
        this.submitting = false;
        this.successMessage = 'Beneficiary added successfully!';
        this.resetForm();
        setTimeout(() => {
          this.closeAddForm();
          this.loadBeneficiaries();
        }, 1000);
      },
      error: (err) => {
        this.submitting = false;
        this.error = err?.error?.message || 'Failed to add beneficiary';
      }
    });
  }

  deleteBeneficiary(id: number) {
    if (confirm('Are you sure you want to delete this beneficiary?')) {
      this.benService.delete(id).subscribe({
        next: () => {
          this.successMessage = 'Beneficiary deleted successfully!';
          this.loadBeneficiaries();
        },
        error: (err) => {
          this.error = err?.error?.message || 'Failed to delete beneficiary';
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
