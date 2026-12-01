# CV sources

The HTML files provide the content and print styles for the downloadable CVs. The English CV uses a single-column US Letter layout. The Turkish CV uses a two-column A4 layout and includes the original portrait.

Print each HTML file with Chromium using the Carlito font, a scale of 100%, background graphics enabled, and browser headers and footers disabled. Use the page size declared in the stylesheet and keep the existing PDF filenames at the repository root.

After every PDF replacement, confirm that each document is one page, reports `Tagged: yes`, and exposes a logical heading/list/link structure:

```sh
pdfinfo Baris_Surkit_CV_EN.pdf
pdfinfo -struct-text Baris_Surkit_CV_EN.pdf
pdfinfo Baris_Surkit_CV_TR.pdf
pdfinfo -struct-text Baris_Surkit_CV_TR.pdf
```

Formal PDF/UA conformance still requires validation with veraPDF and a manual screen-reader reading-order check.
