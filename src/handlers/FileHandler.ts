import type { ProcessedFile } from '@/types';

export class FileHandler {
  private readonly MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  private readonly ALLOWED_TYPES = ['application/pdf'];

  validateFile(file: File): { valid: boolean; error?: string } {
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return {
        valid: false,
        error: 'Only PDF files are allowed',
      };
    }

    if (file.size > this.MAX_FILE_SIZE) {
      return {
        valid: false,
        error: `File size must be less than ${this.formatFileSize(this.MAX_FILE_SIZE)}`,
      };
    }

    return { valid: true };
  }

  async processFile(file: File): Promise<ProcessedFile> {
    const validation = this.validateFile(file);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const content = await file.arrayBuffer();
    const preview = this.generateFilePreview(file);

    return {
      id: this.generateId(),
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      content,
      preview,
    };
  }

  async extractFileContent(file: File): Promise<string> {
    // For now, we'll just return a placeholder
    // In a real implementation, you'd use a PDF parsing library
    return `Content from ${file.name} (${this.formatFileSize(file.size)})`;
  }

  generateFilePreview(file: File): string {
    return `📄 ${file.name} (${this.formatFileSize(file.size)})`;
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}