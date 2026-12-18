'use client';

import { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  PhotoIcon,
  DevicePhoneMobileIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  SparklesIcon,
  ArrowPathIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import { DeviceFrame } from './DeviceFrame';
import { detectDeviceType, type DeviceType } from '@/utils/imageDetection';
import { processImageFile } from '@/lib/audit/image';

const MAX_IMAGES = 2;

interface UsageInfo {
  used: number;
  remaining: number;
  limit: number;
}

export interface UploadedImage {
  base64: string;
  fileName: string;
  deviceType: DeviceType;
  /**
   * True when this image came from the "Try a sample" thumbnails on the upload
   * screen. Sample runs are preview-only — they don't burn a free-audit credit
   * and bypass the paywall so returning users can still explore the flow.
   */
  isSample?: boolean;
}

interface CenterUploadProps {
  onImagesUpload: (images: UploadedImage[]) => void;
  onStartAnalysis?: () => void;
  onOpenChat?: () => void;
  onClear?: () => void;
  onStartDemo?: () => void;
  uploadedImages?: UploadedImage[];
  isAnalyzing?: boolean;
  hasResults?: boolean;
  showDeviceFrame?: boolean;
  onToggleFrame?: () => void;
  /** Content rendered above the upload card */
  header?: React.ReactNode;
  children?: React.ReactNode;
  /** When true, shifts content left to make room for floating sidebar */
  sidebarOpen?: boolean;
}

export function CenterUpload({
  onImagesUpload,
  onStartAnalysis,
  onOpenChat,
  onClear,
  onStartDemo,
  uploadedImages = [],
  isAnalyzing = false,
  hasResults = false,
  showDeviceFrame = true,
  onToggleFrame,
  header,
  children,
  sidebarOpen = false,
}: CenterUploadProps) {
  const [isDetecting, setIsDetecting] = useState(false);
  const [usage, setUsage] = useState<UsageInfo | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch usage on mount
  useEffect(() => {
    fetch('/api/audit/usage')
      .then(res => res.json())
      .then(data => setUsage(data))
      .catch(() => setUsage(null));
  }, []);

  // Reset carousel index when images change
  useEffect(() => {
    if (uploadedImages.length === 0) setCurrentIndex(0);
  }, [uploadedImages.length]);

  const processFiles = useCallback(async (files: File[]) => {
    if (files.length === 0) return;

    setIsDetecting(true);
    try {
      const newImages: UploadedImage[] = [];

      for (const file of files) {
        // Downscale large screenshots before upload — Anthropic's vision API
        // rejects images over ~5MB / extreme dimensions ("Could not process image").
        const { base64 } = await processImageFile(file);

        const result = await detectDeviceType(base64);
        newImages.push({
          base64,
          fileName: file.name,
          deviceType: result.deviceType,
        });
      }

      // Merge with existing, cap at MAX_IMAGES
      const merged = [...uploadedImages, ...newImages].slice(0, MAX_IMAGES);
      onImagesUpload(merged);
      // Show the first newly added image
      setCurrentIndex(uploadedImages.length);
    } finally {
      setIsDetecting(false);
    }
  }, [onImagesUpload, uploadedImages]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    // Cap files to remaining slots
    const remaining = MAX_IMAGES - uploadedImages.length;
    const filesToProcess = acceptedFiles.slice(0, Math.max(remaining, 1));
    await processFiles(filesToProcess);
  }, [processFiles, uploadedImages.length]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp'],
    },
    maxSize: 10 * 1024 * 1024,
    multiple: true,
    noClick: true,
  });

  // Paste support — Cmd+V / Ctrl+V anywhere on the page
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const files = e.clipboardData?.files;
      if (!files || files.length === 0) return;
      const imageFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
      if (imageFiles.length === 0) return;
      e.preventDefault();
      const remaining = MAX_IMAGES - uploadedImages.length;
      processFiles(imageFiles.slice(0, Math.max(remaining, 1)));
    };
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [processFiles, uploadedImages.length]);

  const hasImages = uploadedImages.length > 0;
  const currentImage = uploadedImages[currentIndex];
  const isMultiple = uploadedImages.length > 1;

  // Navigation
  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i - 1 + uploadedImages.length) % uploadedImages.length);
  };
  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((i) => (i + 1) % uploadedImages.length);
  };

  // If images are uploaded, show carousel/single view
  if (hasImages && currentImage) {
    return (
      <div className="absolute inset-0" {...getRootProps()}>
        <input {...getInputProps()} />

        {/* Image area — shifts left when sidebar is open */}
        {/* brand-audit-ignore: pr offset must match floating sidebar width */}
        <div className={`absolute inset-0 flex items-center justify-center p-4 transition-[padding] duration-500 ${sidebarOpen ? 'lg:pr-96' : ''}`}>

        {/* Device frame container */}
        <div className="relative flex flex-col items-center justify-center max-h-full overflow-hidden">
          {/* Image display - with or without device frame */}
          <div className={`relative transition-all duration-500 ${isAnalyzing ? 'blur-[2px] opacity-80' : ''}`}>
            {showDeviceFrame ? (
              <DeviceFrame
                deviceType={currentImage.deviceType}
                imageSrc={currentImage.base64}
                imageAlt={currentImage.fileName || 'Uploaded screenshot'}
              />
            ) : (
              <div className="relative max-w-full max-h-[70dvh]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentImage.base64}
                  alt={currentImage.fileName || 'Uploaded screenshot'}
                  className="max-w-full max-h-[70dvh] object-contain rounded-lg shadow-lg"
                />
              </div>
            )}

            {/* Carousel navigation arrows — only when multiple images */}
            {isMultiple && !isAnalyzing && (
              <>
                <button
                  type="button"
                  onClick={goToPrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-background-primary/90 backdrop-blur-sm rounded-full shadow-lg border border-border-primary/50 text-text-secondary hover:text-text-primary hover:bg-background-primary transition-colors z-dropdown cursor-pointer"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-background-primary/90 backdrop-blur-sm rounded-full shadow-lg border border-border-primary/50 text-text-secondary hover:text-text-primary hover:bg-background-primary transition-colors z-dropdown cursor-pointer"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Analyzing indicator */}
          {isAnalyzing && (
            <div className="mt-3 px-4 py-2 bg-accent-subtle rounded-full text-sm text-accent-primary font-medium animate-pulse">
              Analyzing {uploadedImages.length > 1 ? `${uploadedImages.length} screenshots` : 'your design'}...
            </div>
          )}

          {/* Page dots for multi-image */}
          {!isAnalyzing && isMultiple && (
            <div className="mt-3 flex items-center gap-2">
              {uploadedImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    i === currentIndex
                      ? 'bg-accent-primary scale-125'
                      : 'bg-text-tertiary/40 hover:bg-text-tertiary'
                  }`}
                />
              ))}
              <span className="text-xs text-text-tertiary ml-1">
                {currentIndex + 1}/{uploadedImages.length}
              </span>
            </div>
          )}

          {/* Toolbar — flows below the device frame */}
          {!isAnalyzing && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-background-primary/90 backdrop-blur-sm rounded-2xl sm:rounded-full shadow-sm border border-border-primary/30">
              {/* Analyze or New Audit — primary CTA */}
              {!hasResults && onStartAnalysis ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onStartAnalysis(); }}
                  className="flex items-center gap-2 px-5 py-2 bg-accent-primary text-white dark:text-gray-900 rounded-full text-sm font-semibold hover:bg-accent-hover transition-all cursor-pointer"
                >
                  <SparklesIcon className="w-4 h-4" />
                  Analyze{uploadedImages.length > 1 ? ` (${uploadedImages.length})` : ''}
                </button>
              ) : hasResults && onClear ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onClear(); }}
                  className="flex items-center gap-2 px-5 py-2 bg-accent-primary text-white dark:text-gray-900 rounded-full text-sm font-semibold hover:bg-accent-hover transition-all cursor-pointer"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  New Audit
                </button>
              ) : null}

              {/* Chat — post-analysis only */}
              {hasResults && onOpenChat && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onOpenChat(); }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-background-secondary transition-colors cursor-pointer"
                >
                  <ChatBubbleLeftRightIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Chat with Design Mentor</span>
                  <span className="sm:hidden">Chat</span>
                </button>
              )}

              {/* Add More — always available if under limit */}
              {uploadedImages.length < MAX_IMAGES && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); open(); }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-background-secondary transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  Add More
                </button>
              )}

              <div className="hidden sm:block w-px h-5 bg-border-primary/50" />

              {/* Frame toggle */}
              {onToggleFrame && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onToggleFrame(); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm text-text-tertiary hover:text-text-primary hover:bg-background-secondary transition-colors cursor-pointer"
                >
                  <DevicePhoneMobileIcon className="w-4 h-4" />
                  {showDeviceFrame ? 'Hide Frame' : 'Show Frame'}
                </button>
              )}

              {/* Clear — pre-analysis only */}
              {!hasResults && onClear && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onClear(); }}
                  className="px-3 py-2 rounded-full text-sm text-text-tertiary hover:text-text-primary hover:bg-background-secondary transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          )}
        </div>

        {/* Close image area div */}
        </div>

        {/* Drag overlay */}
        {isDragActive && !isAnalyzing && (
          <div className="absolute inset-0 bg-accent-primary/10 backdrop-blur-sm flex items-center justify-center rounded-lg border-2 border-dashed border-accent-primary">
            <p className="text-lg font-medium text-accent-primary">
              Drop to add {uploadedImages.length < MAX_IMAGES ? `(${MAX_IMAGES - uploadedImages.length} slots left)` : '(max reached)'}
            </p>
          </div>
        )}

      </div>
    );
  }

  // Show loading state during detection
  if (isDetecting) {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-text-secondary">Detecting device type...</p>
        </div>
      </div>
    );
  }

  // Default: show upload modal
  return (
    <div className="absolute inset-0 flex flex-col items-center p-8 overflow-y-auto">
      {/* Spacer to vertically center when content fits */}
      <div className="flex-1 min-h-0" />
      {/* Header content above upload card */}
      {header}
      {/* Upload Card */}
      <div className="relative w-full max-w-md z-dropdown">
        <div
          {...getRootProps()}
          className="relative bg-background-primary rounded-3xl shadow-xl p-5"
        >
          <input {...getInputProps()} />

          {/* Drop Zone */}
          <div
            onClick={open}
            className={`
              p-8 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all
              ${isDragActive
                ? 'border-accent-primary bg-accent-subtle'
                : 'border-border-primary hover:border-accent-primary'
              }
            `}
          >
            <PhotoIcon className="w-10 h-10 mx-auto mb-2 text-text-tertiary" />
            <p className="text-sm font-medium text-text-primary">
              {isDragActive ? 'Drop them here!' : 'Drop any AI interface screenshot'}
            </p>
            <p className="text-xs text-text-tertiary mt-1">PNG, JPG or WebP, up to {MAX_IMAGES} images</p>
          </div>

          {/* Demo link */}
          {onStartDemo && (
            <p className="text-center mt-4">
              <button
                type="button"
                onClick={onStartDemo}
                className="text-sm text-accent-primary hover:underline cursor-pointer"
              >
                or try a demo analysis
              </button>
            </p>
          )}
        </div>

        {/* Usage indicator */}
        {usage && (
          <div className="mt-4 text-center">
            <p className="text-xs text-text-tertiary">
              {usage.remaining > 0 ? (
                <>
                  <span className="font-medium text-text-secondary">{usage.remaining}</span>
                  {' '}of {usage.limit} free analyses left today
                </>
              ) : (
                <span className="text-status-warning">Daily limit reached</span>
              )}
            </p>
          </div>
        )}

      </div>

      {/* Extra content below upload (e.g. marketing pitch) — outside max-w-sm constraint */}
      {children}

      {/* Bottom spacer for vertical centering */}
      <div className="flex-1 min-h-0" />
    </div>
  );
}
