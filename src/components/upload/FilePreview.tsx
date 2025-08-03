import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Attachment } from '@/types';

interface FilePreviewProps {
  attachment: Attachment;
}

export function FilePreview({ attachment }: FilePreviewProps) {
  const handleDownload = () => {
    if (attachment.content) {
      const blob = new Blob([attachment.content], { type: attachment.fileType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = attachment.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <FileText className="h-8 w-8 text-muted-foreground flex-shrink-0 mt-1" />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm truncate">{attachment.fileName}</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {formatFileSize(attachment.fileSize)} • PDF
            </p>
            <p className="text-xs text-muted-foreground">
              Uploaded {new Date(attachment.uploadedAt).toLocaleDateString()}
            </p>
          </div>
          {attachment.content && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDownload}
              className="h-8 w-8 p-0 flex-shrink-0"
            >
              <Download className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}