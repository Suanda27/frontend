"use client";

import { cn } from "@/lib/utils";
import { Upload, FileText, X } from "lucide-react";
import { useCallback, useState } from "react";

interface FileUploadProps {
  onFileSelect?: (file: File) => void;
  accept?: string;
  maxSizeMB?: number;
  className?: string;
  label?: string;
}

export function FileUpload({
  onFileSelect,
  accept = ".pdf,.doc,.docx",
  maxSizeMB = 10,
  className,
  label = "Upload file proposal",
}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const handleFile = useCallback(
    (selectedFile: File) => {
      setFile(selectedFile);
      onFileSelect?.(selectedFile);

      // Mock upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev === null || prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 20;
        });
      }, 200);
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile) handleFile(droppedFile);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (selectedFile) handleFile(selectedFile);
    },
    [handleFile]
  );

  const removeFile = () => {
    setFile(null);
    setUploadProgress(null);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <label className="text-sm font-medium text-ink">{label}</label>

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors",
            dragOver
              ? "border-navy-600 bg-navy-100/50"
              : "border-navy-100 hover:border-navy-600/50 hover:bg-navy-100/30"
          )}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <Upload className="w-8 h-8 text-navy-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-ink">
              Drag & drop file di sini
            </p>
            <p className="text-xs text-muted-text mt-1">
              atau klik untuk memilih file • Maks {maxSizeMB}MB
            </p>
          </label>
        </div>
      ) : (
        <div className="border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-navy-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-navy-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{file.name}</p>
                <p className="text-xs text-muted-text">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              className="text-muted-text hover:text-danger transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {uploadProgress !== null && uploadProgress < 100 && (
            <div className="mt-3">
              <div className="w-full bg-navy-100 rounded-full h-1.5">
                <div
                  className="bg-navy-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {uploadProgress === 100 && (
            <p className="text-xs text-success font-medium mt-2">
              ✓ File berhasil diupload
            </p>
          )}
        </div>
      )}
    </div>
  );
}
