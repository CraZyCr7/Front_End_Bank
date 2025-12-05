import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  slides = [
    {
      id: 'home-loan',
      kicker: 'Home Loans',
      title: 'Your dream home is just a few clicks away.',
      subtitle:
        'Explore pre‑verified properties and apply for a home loan online with simple documentation and quick decisions.',
      primaryCta: 'Explore properties',
      secondaryCta: 'Get started now',
      cardTitle: 'Instant Home Loan Made Easy'
    },
    {
      id: 'balance-transfer',
      kicker: 'Balance Transfer',
      title: 'Move your existing home loan and save more every month.',
      subtitle:
        'Transfer your current home loan and enjoy competitive rates, lower EMIs and transparent charges.',
      primaryCta: 'Check savings',
      secondaryCta: 'Start transfer request',
      cardTitle: 'Home Loan Balance Transfer'
    },
    {
      id: 'top-up',
      kicker: 'Top‑up Loans',
      title: 'Get extra funds on your existing home loan.',
      subtitle:
        'Use a top‑up on your home loan for renovation, education or other planned expenses at attractive rates.',
      primaryCta: 'View top‑up options',
      secondaryCta: 'Check eligibility',
      cardTitle: 'Top‑up on Existing Loan'
    }
  ];

  activeIndex = 0;
  private slideTimerId: any;
  private readonly slideIntervalMs = 7000;

  get currentSlide() {
    return this.slides[this.activeIndex];
  }

  setSlide(index: number) {
    this.activeIndex = index;
    this.restartAutoSlide();
  }

  nextSlide() {
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;
  }

  private startAutoSlide() {
    this.clearAutoSlide();
    this.slideTimerId = setInterval(() => {
      this.nextSlide();
    }, this.slideIntervalMs);
  }

  private restartAutoSlide() {
    this.startAutoSlide();
  }

  private clearAutoSlide() {
    if (this.slideTimerId) {
      clearInterval(this.slideTimerId);
      this.slideTimerId = null;
    }
  }

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.clearAutoSlide();
  }
}


