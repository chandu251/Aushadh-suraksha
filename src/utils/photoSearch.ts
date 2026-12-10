export interface PhotoExtractionResult {
  isMedicineLabel: boolean;
  detectedBrandName: string;
  detectedIngredients: string[];
  dosageForm: string;
  confidence: 'high' | 'medium' | 'low';
}

export type PhotoQueryBuildOutcome =
  | {
      ok: true;
      searchQuery: string;
      detectedSummary: string;
    }
  | {
      ok: false;
      reason: 'not_medicine' | 'unreadable';
    };

/**
 * Converts OCR/vision extraction from a medicine photo into a deterministic
 * search query for `searchMedicine`. Prefers verified active ingredients
 * printed on the strip when present, and never invents missing details.
 */
export function buildQueryFromPhotoExtraction(
  extraction: PhotoExtractionResult
): PhotoQueryBuildOutcome {
  if (!extraction.isMedicineLabel) {
    return { ok: false, reason: 'not_medicine' };
  }

  const cleanIngredients = extraction.detectedIngredients
    .map((item) => item.trim())
    .filter(Boolean);
  const cleanBrand = extraction.detectedBrandName.trim();

  if (cleanIngredients.length === 0 && !cleanBrand) {
    return { ok: false, reason: 'unreadable' };
  }

  if (cleanIngredients.length > 0) {
    const ingredientsJoined = cleanIngredients.join(' + ');
    const summaryParts = [
      cleanBrand ? `${cleanBrand}` : null,
      ingredientsJoined,
      extraction.dosageForm.trim() || null,
    ].filter(Boolean);

    return {
      ok: true,
      searchQuery: ingredientsJoined,
      detectedSummary: summaryParts.join(' · '),
    };
  }

  const summaryParts = [cleanBrand, extraction.dosageForm.trim() || null].filter(Boolean);
  return {
    ok: true,
    searchQuery: cleanBrand,
    detectedSummary: summaryParts.join(' · '),
  };
}

/**
 * Reads an image File and returns base64 payload + MIME type, resizing oversized
 * mobile camera photos cleanly to fit within backend upload limits.
 */
export async function preparePhotoForUpload(
  file: File
): Promise<{ imageBase64: string; mimeType: string; previewUrl: string }> {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
  const fileType = file.type.toLowerCase();
  if (!allowedTypes.includes(fileType)) {
    throw new Error('UNSUPPORTED_FILE_TYPE');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('READ_FAILED'));
    };
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.readAsDataURL(file);
  });

  // For standard browser-decodable formats larger than 1.5 MB, downscale smoothly to max 1600px
  if (
    file.size > 1_500_000 &&
    (fileType === 'image/jpeg' || fileType === 'image/jpg' || fileType === 'image/png' || fileType === 'image/webp')
  ) {
    try {
      const compressedDataUrl = await downscaleImageDataUrl(dataUrl, 1600, 0.86);
      const base64 = compressedDataUrl.split(',')[1] ?? '';
      return {
        imageBase64: base64,
        mimeType: 'image/jpeg',
        previewUrl: compressedDataUrl,
      };
    } catch {
      // Fall back to original if canvas decode is unavailable
    }
  }

  const base64 = dataUrl.split(',')[1] ?? '';
  return {
    imageBase64: base64,
    mimeType: fileType === 'image/jpg' ? 'image/jpeg' : fileType,
    previewUrl: dataUrl,
  };
}

function downscaleImageDataUrl(
  dataUrl: string,
  maxDimension: number,
  quality: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
      const targetWidth = Math.max(1, Math.round(img.width * scale));
      const targetHeight = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('NO_CANVAS_CONTEXT'));
        return;
      }
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'));
    img.src = dataUrl;
  });
}
