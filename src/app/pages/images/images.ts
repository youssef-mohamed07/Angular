import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ImageService } from '../../services/image.service';
import { MedicalImage } from '../../models/image.model';

@Component({
  selector: 'app-images',
  imports: [CommonModule, FormsModule],
  templateUrl: './images.html',
  styleUrl: './images.css',
})
export class Images implements OnInit {
  allImages: MedicalImage[] = [];
  filteredImages: MedicalImage[] = [];
  viewMode: 'grid' | 'list' = 'grid';
  
  // Filters
  filterAiStatus: string = 'all';
  filterReviewStatus: string = 'all';
  filterDateRange: string = 'all';
  searchTerm: string = '';

  constructor(private imageService: ImageService) {}

  ngOnInit(): void {
    this.imageService.getImages().subscribe(images => {
      this.allImages = images;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = [...this.allImages];

    // Filter by AI status
    if (this.filterAiStatus !== 'all') {
      filtered = filtered.filter(img => img.aiStatus === this.filterAiStatus);
    }

    // Filter by review status
    if (this.filterReviewStatus !== 'all') {
      filtered = filtered.filter(img => img.reviewStatus === this.filterReviewStatus);
    }

    // Filter by date range
    if (this.filterDateRange !== 'all') {
      const now = new Date();
      filtered = filtered.filter(img => {
        const daysDiff = Math.floor((now.getTime() - img.uploadDate.getTime()) / (1000 * 60 * 60 * 24));
        
        switch (this.filterDateRange) {
          case 'today':
            return daysDiff === 0;
          case 'week':
            return daysDiff <= 7;
          case 'month':
            return daysDiff <= 30;
          default:
            return true;
        }
      });
    }

    // Filter by search term
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(img => 
        img.patientName.toLowerCase().includes(term) ||
        img.aiAnalysis?.diagnosis.toLowerCase().includes(term) ||
        img.doctorReview?.diagnosis.toLowerCase().includes(term)
      );
    }

    this.filteredImages = filtered;
  }

  toggleViewMode(): void {
    this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid';
  }

  resetFilters(): void {
    this.filterAiStatus = 'all';
    this.filterReviewStatus = 'all';
    this.filterDateRange = 'all';
    this.searchTerm = '';
    this.applyFilters();
  }

  getConfidenceClass(confidence?: number): string {
    if (!confidence) return '';
    if (confidence >= 0.8) return 'high';
    if (confidence >= 0.6) return 'medium';
    return 'low';
  }
}

