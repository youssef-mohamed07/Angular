import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ImageService } from '../../services/image.service';
import { AiService } from '../../services/ai.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-upload',
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.css',
})
export class Upload {
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  isDragging = false;
  isAnalyzing = false;
  aiResult: any = null;

  constructor(
    private imageService: ImageService,
    private aiService: AiService,
    private authService: AuthService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  private handleFile(file: File): void {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    this.selectedFile = file;
    this.aiResult = null;

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  analyzeWithAI(): void {
    if (!this.selectedFile) return;

    this.isAnalyzing = true;
    this.aiResult = null;

    // First upload the image
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return;

    this.imageService.uploadImage(
      this.selectedFile,
      currentUser.id,
      currentUser.name
    ).subscribe(uploadedImage => {
      // Then analyze with AI
      this.aiService.analyzeImage(this.selectedFile!).subscribe(analysis => {
        this.aiResult = analysis;
        this.isAnalyzing = false;

        // Update the image with AI analysis
        this.imageService.updateImageWithAIAnalysis(uploadedImage.id, analysis);
      });
    });
  }

  reset(): void {
    this.selectedFile = null;
    this.previewUrl = null;
    this.aiResult = null;
    this.isAnalyzing = false;
  }

  viewAllImages(): void {
    this.router.navigate(['/images']);
  }
}

