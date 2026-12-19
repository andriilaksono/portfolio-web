export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export async function downloadCvFile(url: string, fileName: string): Promise<void> {
  try {
    const response = await fetch(url, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch CV: ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const header = new TextDecoder().decode(buffer.slice(0, 5));
    if (header !== '%PDF-') {
      throw new Error('Fetched file is not a valid PDF document');
    }

    const pdfBlob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = fileName;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 10000);
  } catch {
    const fallbackAnchor = document.createElement('a');
    fallbackAnchor.href = url;
    fallbackAnchor.target = '_blank';
    fallbackAnchor.rel = 'noopener noreferrer';
    fallbackAnchor.style.display = 'none';
    document.body.appendChild(fallbackAnchor);
    fallbackAnchor.click();
    document.body.removeChild(fallbackAnchor);
  }
}
