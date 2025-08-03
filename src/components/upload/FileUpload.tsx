import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileText, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileHandler } from '@/handlers/FileHandler';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  maxFiles?: number;
  className?: string;
}

export function FileUpload({ onFilesSelected, maxFiles = 5, className }: FileUploadProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const fileHandler = new FileHandler();

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setErrors([]);
    const newErrors: string[] = [];

    // Validate each file
    const validFiles: File[] = [];
    acceptedFiles.forEach(file => {
      const validation = fileHandler.validateFile(file);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        newErrors.push(`${file.name}: ${validation.error}`);
      }
    });

    // Add rejected file errors
    rejectedFiles.forEach(({ file, errors }) => {
      const errorMessages = errors.map((e: any) => e.message).join(', ');
      newErrors.push(`${file.name}: ${errorMessages}`);
    });

    if (newErrors.length > 0) {
      setErrors(newErrors);
    }

    if (validFiles.length > 0) {
      const updatedFiles = [...selectedFiles, ...validFiles].slice(0, maxFiles);
      setSelectedFiles(updatedFiles);
      onFilesSelected(updatedFiles);
    }
  }, [selectedFiles, onFilesSelected, maxFiles, fileHandler]);

  const removeFile = (index: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
    onFilesSelected(updatedFiles);
  };

  const clearAll = () => {
    setSelectedFiles([]);
    setErrors([]);
    onFilesSelected([]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles,
    multiple: true,
  });

  return (
    <div className={cn('space-y-4', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'group border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200',
          isDragActive
            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10 scale-[1.02] shadow-lg shadow-blue-500/20'
            : 'border-border/50 hover:border-blue-400 hover:bg-blue-50/30 dark:hover:bg-blue-900/5',
          selectedFiles.length > 0 && 'border-green-500 bg-green-50/30 dark:bg-green-900/10'
        )}
      >
        <input {...getInputProps()} />
        <div className={cn(
          'w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-200',
          isDragActive 
            ? 'bg-blue-100 dark:bg-blue-900/50 scale-110' 
            : selectedFiles.length > 0 
              ? 'bg-green-100 dark:bg-green-900/50' 
              : 'bg-muted group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50'
        )}>
          {selectedFiles.length > 0 ? (
            <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
          ) : (
            <Upload className={cn(
              'w-8 h-8 transition-all duration-200',
              isDragActive ? 'text-blue-600 dark:text-blue-400 scale-110' : 'text-muted-foreground group-hover:text-blue-600'
            )} />
          )}
        </div>
        
        {isDragActive ? (
          <div className="animate-in zoom-in-95 duration-200">
            <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg mb-2">Drop your files here!</p>
            <p className="text-sm text-blue-500/80">Release to upload</p>
          </div>
        ) : (
          <div>
            <p className="text-foreground font-semibold text-lg mb-2">
              {selectedFiles.length > 0 ? `${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''} selected` : 'Upload PDF Documents'}
            </p>
            <p className="text-muted-foreground mb-2">
              Drag & drop your PDF files here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground/70">
              Up to {maxFiles} files • Max 10MB each • PDF format only
            </p>
          </div>
        )}
      </div>

      {errors.length > 0 && (
        <div className="space-y-2 animate-in slide-in-from-top-2 duration-200">
          {errors.map((error, index) => (
            <div key={index} className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
              <X className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          ))}
        </div>
      )}

      {selectedFiles.length > 0 && (
        <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-foreground">Selected Files ({selectedFiles.length})</h4>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={clearAll}
              className="text-xs hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20 dark:hover:text-red-400"
            >
              Clear All
            </Button>
          </div>
          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div
                key={index}
                className="group flex items-center justify-between p-4 bg-white dark:bg-slate-800 border border-border/50 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/50 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {fileHandler.formatFileSize(file.size)} • PDF Document
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}