import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BeneficiaryService } from '../beneficiary.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-beneficiary-add',
  templateUrl: './beneficiary-add.component.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class BeneficiaryAddComponent {

  form;

  verifying = false;
  verifiedName: string | null = null;
  error: string | null = null;
  success: string | null = null;

  constructor(
    private fb: FormBuilder,
    private benService: BeneficiaryService,
    private router: Router
  ) {
    this.form = this.fb.group({
      beneficiaryName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      bankName: ['', Validators.required],
      ifsc: ['', Validators.required]
    });
  }

  verifyAccount() {
    this.verifying = true;
    this.error = null;
    this.verifiedName = null;

    const accNum = this.form.value.accountNumber!;

    this.benService.verify(accNum).subscribe({
      next: (res: any) => {
        this.verifying = false;
        this.verifiedName = res?.ownerName || 'Verified';
      },
      error: () => {
        this.verifying = false;
        this.error = "Account number not valid or verification failed.";
      }
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.benService.addBeneficiary(this.form.value).subscribe({
      next: () => {
        this.success = "Beneficiary added!";
        setTimeout(() => this.router.navigate(['/accounts/beneficiaries']), 800);
      },
      error: (err) => {
        this.error = err?.error?.message || "Failed to add beneficiary";
      }
    });
  }
}
