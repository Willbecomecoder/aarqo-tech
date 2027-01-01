// The single source for every free tool: page copy, metadata, JSON-LD, sitemap and links.
// A new tool also needs its UI added to app/components/ToolRunner.tsx.

export const toolCategories = {
  image: { name: "Image", tagline: "Compress, convert and resize photos" },
  pdf: { name: "PDF", tagline: "Merge, split, rotate and create PDFs" },
  security: { name: "QR & Security", tagline: "QR codes and strong passwords" },
  calculators: { name: "Calculators", tagline: "Money, dates, health and percentages" },
  text: { name: "Text & Dev", tagline: "Word counts, letter case, JSON and Base64" },
} as const;

export type ToolCategoryId = keyof typeof toolCategories;

export type Tool = {
  slug: string;
  name: string;
  category: ToolCategoryId;
  primaryKeyword: string;
  keywords: string[];
  h1: string;
  /** 60 characters at most. */
  title: string;
  /** 155 characters at most. */
  description: string;
  trustBadge: string;
  /** Completes the heading "How to …". */
  action: string;
  intro: [string, string];
  howTo: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
  /** Footer link text when it differs from the name, or false to leave the tool out of the footer. */
  footer?: string | false;
};

export const freeTools: Tool[] = [
  /* ---------- Image ---------- */
  {
    slug: "image-compressor",
    name: "Image Compressor",
    category: "image",
    footer: "Compress Image",
    primaryKeyword: "compress image online",
    keywords: ["image compressor", "compress image to 50kb", "reduce photo size", "compress jpg to 20kb", "compress image to 100kb"],
    h1: "Compress Image Online",
    title: "Image Compressor – Reduce JPG, PNG & WebP Size Free",
    description:
      "Free image compressor for forms and websites: shrink photos to 20KB, 50KB, 100KB or 200KB in your browser, in batches. No signup, no upload.",
    trustBadge: "100% Private · No Upload",
    action: "compress an image online",
    intro: [
      "Job portals, exam forms and visa sites often reject a photo for being a few KB too big. Pick the limit you were given and this compressor searches for the best quality that fits under it, so you do not have to guess at a quality setting.",
      "It lowers quality first and reduces the width and height only when that is not enough. You see the size before and after for every photo, and you can add a whole folder of images and download the results together as a ZIP.",
    ],
    howTo: [
      "Drop your JPG, PNG or WebP images into the box, or tap it to choose them.",
      "Pick a target size: 20 KB, 50 KB, 100 KB or 200 KB.",
      "Press Compress and compare the size before and after.",
      "Download each image, or get them all in one ZIP file.",
    ],
    faqs: [
      {
        question: "How do I compress an image to 50KB?",
        answer:
          "Add your image, choose the 50 KB target and press Compress. The result is always at or below 50 KB, so it passes upload forms with that limit.",
      },
      {
        question: "Will compressing a photo to 20KB make it blurry?",
        answer:
          "A large photo will lose some detail, because 20 KB is very small. The tool reduces the dimensions to keep the picture clean, which works well for passport-size photos and signatures. Use 100 KB or 200 KB if you need more detail.",
      },
      {
        question: "Can I compress several images at once?",
        answer: "Yes. Add as many as you like. They are processed one after another so your phone or laptop does not run out of memory.",
      },
      {
        question: "Why did my PNG turn into a JPG?",
        answer:
          "JPG can reach small file sizes that PNG cannot, so compressed images are saved as JPG and transparent areas become white. A PNG that is already under your target is left unchanged.",
      },
    ],
    related: ["image-enhancer", "image-resizer", "image-converter", "jpg-to-pdf"],
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    category: "image",
    primaryKeyword: "image converter online",
    keywords: ["png to jpg", "webp to jpg", "jpg to png", "jpg to webp", "webp to png"],
    h1: "Image Converter Online",
    title: "Image Converter – JPG, PNG & WebP Free",
    description:
      "Free browser-based converter for JPG, PNG and WebP images. Convert in batches with no watermark, no signup and no upload.",
    trustBadge: "Batch Convert · Local",
    action: "use the image converter online",
    intro: [
      "You saved a picture as WebP and the app you need will not open it, or a site only accepts JPG. This converter switches images between the three formats the web uses most: JPG, PNG and WebP.",
      "JPG suits photos, PNG keeps transparency and sharp edges for logos and screenshots, and WebP makes smaller files for websites. A quality slider lets you balance size against detail for JPG and WebP.",
    ],
    howTo: [
      "Add one or more JPG, PNG or WebP images.",
      "Choose the format you want to convert to.",
      "For JPG or WebP, set the quality. 90% is a good starting point.",
      "Press Convert, then download the images one at a time or as a ZIP.",
    ],
    faqs: [
      {
        question: "How do I convert WebP to JPG?",
        answer: "Add the WebP file, choose JPG and press Convert. The new file keeps the same name with a .jpg ending.",
      },
      {
        question: "Does converting JPG to PNG improve quality?",
        answer:
          "No. PNG stops any further loss, but it cannot bring back detail the JPG already dropped. Expect a larger file with the same picture.",
      },
      {
        question: "What happens to a transparent background?",
        answer: "PNG and WebP keep it. JPG does not support transparency, so those areas turn white.",
      },
      {
        question: "Which format is best for a website?",
        answer:
          "WebP usually gives the smallest file at the same visual quality, and all current browsers can show it. Keep a JPG or PNG copy for email and older software.",
      },
      {
        question: "Why can my browser not save WebP?",
        answer:
          "Some browsers, including Safari, can open WebP images but cannot create them. The tool tells you when that happens. Use Chrome, Edge or Firefox, or choose JPG or PNG.",
      },
    ],
    related: ["image-enhancer", "image-compressor", "image-resizer", "jpg-to-pdf"],
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    category: "image",
    footer: "Resize Image",
    primaryKeyword: "resize image online",
    keywords: ["image resizer", "resize image in pixels", "resize image to 100kb", "reduce image dimensions", "resize photo for online form"],
    h1: "Resize Image Online",
    title: "Image Resizer – Resize by Pixels, % or KB Free",
    description:
      "Resize photos free to exact pixels, a percentage or a KB limit for web, print and online forms. Browser-based, with no signup and no upload.",
    trustBadge: "Exact Size · No Sign-Up",
    action: "resize an image online",
    intro: [
      "Some forms ask for a photo that is exactly 200 × 230 pixels. Others only care that it stays under 100 KB. This resizer handles both, and can also scale a picture by a simple percentage.",
      "With the aspect ratio locked, you type one side and the other follows, so faces and logos are not stretched. Unlock it when a form demands exact dimensions that do not match your photo.",
    ],
    howTo: [
      "Choose a JPG, PNG or WebP image. Its current size appears straight away.",
      "Pick how to resize it: pixels, percentage or file size in KB.",
      "Enter your numbers, and keep the aspect ratio locked to avoid stretching.",
      "Press Resize and download the new image.",
    ],
    faqs: [
      {
        question: "How do I resize an image without stretching it?",
        answer: "Keep Lock aspect ratio ticked. When you change the width, the height is worked out for you, and the other way round.",
      },
      {
        question: "Can I resize a photo to an exact size in KB?",
        answer:
          "Choose File size (KB) and type your limit. The result is a JPG at or just under that size. Pixel dimensions shrink only when lower quality alone is not enough.",
      },
      {
        question: "Can I make a small image bigger?",
        answer: "Yes, up to 500% or 16,384 pixels on a side. Enlarging cannot add detail, so a very small picture will look soft.",
      },
      {
        question: "How do I convert inches to pixels for printing?",
        answer:
          "Multiply the inches by the print resolution. At 300 DPI, a 4 × 6 inch photo is 1200 × 1800 pixels, which you can type into the width and height fields.",
      },
    ],
    related: ["image-enhancer", "image-compressor", "image-converter", "jpg-to-pdf"],
  },
  {
    slug: "image-enhancer",
    name: "Photo Enhancer",
    category: "image",
    primaryKeyword: "photo enhancer online",
    keywords: ["image enhancer", "sharpen photo online", "brighten dark photo", "improve photo quality", "increase image size"],
    h1: "Photo Enhancer Online",
    title: "Photo Enhancer – Sharpen, Brighten & Improve Quality Free",
    description:
      "Free photo enhancer: adjust brightness, contrast and colour, sharpen details and enlarge images in your browser. No upload, no signup.",
    trustBadge: "Runs in Browser · No Upload",
    action: "use the photo enhancer online",
    intro: [
      "A photo taken indoors or on a cloudy day often looks flat and a little soft. Auto enhance stretches the tones to use the full range from dark to light, then adds mild sharpening and a touch of colour.",
      "Prefer to decide for yourself? Five sliders control brightness, contrast, saturation, sharpness and noise. Drag the divider across the picture to check each change against the original before you save.",
    ],
    howTo: [
      "Drop in one or more JPG, PNG or WebP photos.",
      "Press Auto enhance, or move the sliders yourself.",
      "Drag the divider on the preview to compare before and after.",
      "Choose 2x or 3x if you need a bigger picture.",
      "Pick JPG, PNG or WebP and download one photo, or all of them as a ZIP.",
    ],
    faqs: [
      {
        question: "How do I make a dark photo brighter?",
        answer:
          "Press Auto enhance first, because it lifts dark tones to suit each photo. If it still looks dark, raise Brightness a little. Areas that are pure black hold no detail to bring back.",
      },
      {
        question: "Can it fix a blurry photo?",
        answer:
          "It can make a slightly soft photo look crisper by strengthening the edges. It cannot rescue a photo that is badly out of focus or has motion blur, because the detail was never recorded.",
      },
      {
        question: "Does enlarging a photo 2x or 3x improve its quality?",
        answer:
          "No. It gives you more pixels with smooth edges, which helps when a print shop or form asks for a minimum size. It does not add real detail, so a small photo will still look soft up close.",
      },
      {
        question: "Why does my photo look grainy after sharpening?",
        answer:
          "Sharpening strengthens grain along with detail, mostly in photos taken in low light. Lower Sharpness or raise Noise reduction until the plain areas look smooth again.",
      },
      {
        question: "Can I enhance several photos at once?",
        answer:
          "Yes. The sliders apply to all your photos, while Auto enhance measures the light in each one separately. Download them together as a ZIP.",
      },
    ],
    related: ["image-compressor", "image-resizer", "image-converter"],
  },

  /* ---------- PDF ---------- */
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    category: "pdf",
    primaryKeyword: "merge pdf files",
    keywords: ["combine pdf", "join pdf files", "merge pdf online free", "merge pdf without watermark", "merge pdf on mobile"],
    h1: "Merge PDF Files Online",
    title: "Merge PDF – Combine Files Free, No Upload & No Watermark",
    description:
      "Join and reorder multiple PDFs into one clean file, free and in your browser. Works on mobile with no upload, no signup and no watermark.",
    trustBadge: "Files Never Leave Device",
    action: "merge PDF files",
    intro: [
      "Send one attachment instead of six. This tool joins bank statements, scanned pages, certificates or invoices into a single PDF, in whatever order you set.",
      "Most PDF joiners copy your documents to their own server first. Here the merging happens on your phone or computer, which matters when the pages carry an Aadhaar number, a salary or a signature.",
    ],
    howTo: [
      "Add two or more PDF files. The page count of each one is shown.",
      "Use the arrows to put them in the right order, and remove any you do not need.",
      "Press Merge.",
      "Download the finished file, named merged.pdf.",
    ],
    faqs: [
      {
        question: "Is it safe to merge confidential PDFs here?",
        answer: "The files are opened and joined on your own device and are not sent to us or anyone else. Closing the tab clears them.",
      },
      {
        question: "How many PDFs can I combine?",
        answer: "There is no fixed limit and no daily quota. Very large files depend on how much memory your phone or computer has.",
      },
      {
        question: "Why does it say my PDF is password-protected?",
        answer:
          "Locked PDFs cannot be merged, including files that open normally but are restricted against editing. Remove the protection in your PDF reader, then add the file again.",
      },
      {
        question: "Will the quality of my pages change?",
        answer:
          "No. Pages are copied as they are, without recompressing text or images. Bookmarks and fillable form fields may stop working in the merged file.",
      },
      {
        question: "Is this a free alternative to iLovePDF or Smallpdf?",
        answer:
          "Yes, for joining PDFs. You can merge and reorder files for free, with no signup and no upload, because the work happens in your browser. iLovePDF and Smallpdf offer a wider range of PDF tools, so they may suit you better when you need more than that.",
      },
    ],
    related: ["pdf-to-jpg", "split-pdf", "rotate-pdf", "jpg-to-pdf"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    category: "pdf",
    primaryKeyword: "split pdf",
    keywords: ["split pdf online", "extract pages from pdf", "separate pdf pages", "split pdf by range", "save one page of a pdf"],
    h1: "Split PDF Online",
    title: "Split PDF – Extract Pages Free & Privately",
    description:
      "Separate PDF pages or extract custom ranges for free. Browser-based, with no upload, no signup and no watermark.",
    trustBadge: "No Watermark · Instant",
    action: "split a PDF",
    intro: [
      "Need only page 7 of a 90-page document? Type the pages you want and get just those, or break the whole file into single pages.",
      "Ranges can become separate PDFs, which is handy for pulling chapters out of a book, or one combined PDF when you are collecting a few pages to send. Your original file is never changed.",
    ],
    howTo: [
      "Choose a PDF. The number of pages is shown.",
      "Type the pages you need, such as 1-3,5, or select Extract each page.",
      "Tick the box if you want all the selected pages in one PDF.",
      "Press Split PDF and download the files.",
    ],
    faqs: [
      {
        question: "How do I extract one page from a PDF?",
        answer: "Type its number, for example 7, and press Split PDF. You get a new PDF with only that page.",
      },
      {
        question: "What does 1-3,5 mean?",
        answer:
          "It means pages 1 to 3, and page 5. By default that makes two PDFs. Tick “Put all selected pages in one PDF” to get a single file with four pages.",
      },
      {
        question: "Can I split a PDF into separate pages?",
        answer:
          "Yes. Choose Extract each page and every page becomes its own PDF. Download them individually or one after another. Your browser may ask you to allow multiple downloads.",
      },
      {
        question: "Can I use it to change the page order?",
        answer: "Yes. List pages in the order you want, such as 3,1,2, and tick the box to put them in one PDF.",
      },
      {
        question: "Is this a free alternative to iLovePDF or Smallpdf for splitting PDFs?",
        answer:
          "Yes. Extracting pages and ranges is free here, needs no signup and runs in your browser, so the PDF is not uploaded. iLovePDF and Smallpdf are fuller PDF suites, which helps if you also want to edit or sign documents.",
      },
    ],
    related: ["pdf-to-jpg", "merge-pdf", "rotate-pdf", "jpg-to-pdf"],
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    category: "pdf",
    primaryKeyword: "jpg to pdf",
    keywords: ["jpg to pdf converter", "photo to pdf", "image to pdf", "png to pdf", "multiple images to one pdf"],
    h1: "JPG to PDF Converter",
    title: "JPG to PDF – Turn Photos into One PDF Free",
    description:
      "Combine JPG, PNG or WebP photos into a single PDF for free. Choose page size and margins in your browser, with no signup and no upload.",
    trustBadge: "Mobile Friendly · Free",
    action: "convert JPG to PDF",
    intro: [
      "Photos of notes, bills or ID cards are easier to submit as one document. Add the pictures, put them in order and save a PDF with one image on each page.",
      "Choose A4 when the file will be printed, or fit the page to the image when it will only be read on screen. Photos that phones store sideways are turned the right way up for you.",
    ],
    howTo: [
      "Add your JPG, PNG or WebP photos.",
      "Move them up or down until the page order is right.",
      "Choose A4 or Fit to image, then pick a margin.",
      "Press Create PDF and download your file.",
    ],
    faqs: [
      {
        question: "How do I turn multiple photos into one PDF?",
        answer: "Select all the photos together or add them in batches. Each one becomes a page, in the order shown in the list.",
      },
      {
        question: "Can I make a PDF from photos on my phone?",
        answer: "Yes. Open this page in your mobile browser, tap the box and pick photos from your gallery. No app is needed.",
      },
      {
        question: "Will the pages be portrait or landscape?",
        answer: "On A4, wide photos get a landscape page and tall photos get a portrait page. Fit to image makes each page match the shape of its photo.",
      },
      {
        question: "Does converting to PDF reduce photo quality?",
        answer:
          "Most JPG photos go into the PDF untouched. PNG and WebP images, and photos stored sideways, are saved again as high-quality JPG, so any difference is hard to see.",
      },
      {
        question: "How do I make the PDF smaller?",
        answer: "Run the photos through our image compressor first, then add the smaller versions here.",
      },
      {
        question: "Is this a free alternative to iLovePDF or Smallpdf for JPG to PDF?",
        answer:
          "Yes, if you want to turn JPG, PNG or WebP photos into a PDF. It is free, browser-based and needs no signup or upload. iLovePDF and Smallpdf also convert other file types, such as Word and Excel, which this tool does not.",
      },
    ],
    related: ["pdf-to-jpg", "merge-pdf", "image-compressor", "image-converter"],
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    category: "pdf",
    primaryKeyword: "convert pdf to jpg",
    keywords: ["pdf to jpg", "pdf to image", "pdf to jpeg", "pdf page to image", "save pdf as jpg"],
    h1: "PDF to JPG Converter",
    title: "PDF to JPG – Convert PDF Pages to Images Free",
    description:
      "Convert PDF pages to high-quality JPG images for free. Browser-based, with no upload, no signup and no watermark.",
    trustBadge: "Private · No Upload",
    action: "convert PDF to JPG",
    intro: [
      "Plenty of places take a picture but not a PDF: WhatsApp status, a slide deck, a photo-only upload box. Turning a PDF page into an image also lets anyone see it without opening a document reader.",
      "Every page appears as a thumbnail, so you can save the whole PDF as JPG files or tick only the pages you need. A screenshot captures just what fits on your screen, while this draws the full page at up to 300 DPI, sharp enough to print.",
    ],
    howTo: [
      "Drop your PDF into the box and wait for the page thumbnails.",
      "Keep all pages selected, or tick only the ones you want.",
      "Choose 1x for sharing on screen or 2x for printing, and set the JPG quality.",
      "Press Convert and watch the progress.",
      "Download a single JPG, or all of them in one ZIP file.",
    ],
    faqs: [
      {
        question: "How do I save a PDF as a JPG on my phone?",
        answer:
          "Open this page in your phone's browser, choose the PDF from your files and press Convert. Each JPG goes to your downloads, ready to share. There is no app to install.",
      },
      {
        question: "Can I convert only one PDF page to an image?",
        answer: "Yes. Press Select none, tick the page you want and convert. You get one JPG named after the PDF and its page number.",
      },
      {
        question: "What resolution should I choose for PDF to image?",
        answer:
          "1x gives 150 DPI, which makes an A4 page about 1240 × 1754 pixels and suits screens and chat apps. 2x gives 300 DPI for printing or small text. A blurry scan inside the PDF stays blurry at any setting.",
      },
      {
        question: "Is there a difference between PDF to JPG and PDF to JPEG?",
        answer: "No. JPG and JPEG are two names for the same image format. The files saved here end in .jpg, and every program that opens JPEG images can open them.",
      },
      {
        question: "Why will my PDF not open here?",
        answer:
          "It may need a password or be damaged, and the message tells you which. Remove the password in your PDF reader, or download the file again if it was cut short.",
      },
    ],
    related: ["jpg-to-pdf", "split-pdf", "merge-pdf"],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    category: "pdf",
    primaryKeyword: "rotate pdf",
    keywords: ["rotate pdf online", "rotate pdf and save", "turn pdf pages", "rotate one page in pdf", "fix sideways pdf"],
    h1: "Rotate PDF Online",
    title: "Rotate PDF – Permanently Turn & Save Pages Free",
    description:
      "Rotate one or all PDF pages by 90°, 180° or 270° and save them permanently. Free and browser-based, with no upload and no signup.",
    trustBadge: "Permanent Save · Private",
    action: "rotate a PDF and save it",
    intro: [
      "Turning the view in a PDF reader usually lasts only until you close it. This tool writes the new angle into the file, so it opens the right way up for everyone you send it to.",
      "Fix a whole upside-down scan with one tap, or correct only the pages that went through the scanner sideways. A numbered outline shows how each page will turn before you save.",
    ],
    howTo: [
      "Choose the PDF you want to fix.",
      "Tap 90°, 180° or 270° to turn every page clockwise.",
      "Change single pages with the menu under each page number.",
      "Press Rotate PDF and download the saved copy.",
    ],
    faqs: [
      {
        question: "How do I rotate a PDF permanently?",
        answer: "Set the angle here, press Rotate PDF and download the new copy. The rotation is stored in the file, so it stays that way in any PDF reader.",
      },
      {
        question: "Can I rotate just one page?",
        answer: "Yes. Leave the others at 0° and pick an angle in the menu for the page you want to turn.",
      },
      {
        question: "How do I turn a page to the left?",
        answer: "Angles are clockwise, so choose 270° for a quarter turn to the left.",
      },
      {
        question: "Why can I not see the contents of my pages?",
        answer:
          "The boxes show each page number and its direction, not the contents. Open the PDF in your reader next to this page if you need to check which pages are sideways.",
      },
    ],
    related: ["merge-pdf", "split-pdf", "jpg-to-pdf"],
  },

  /* ---------- QR & Security ---------- */
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    category: "security",
    primaryKeyword: "qr code generator",
    keywords: ["free qr code generator", "wifi qr code", "whatsapp qr code", "static qr code", "qr code that never expires"],
    h1: "Free QR Code Generator",
    title: "QR Code Generator – Static QR That Never Expires",
    description:
      "Create permanent static QR codes for URLs, Wi-Fi and WhatsApp in your browser. Free PNG and SVG downloads, no scan limits and no signup.",
    trustBadge: "Static QR · Never Expires",
    action: "use the QR code generator",
    intro: [
      "Some QR services send every scan through their own link, then ask for payment to keep it working. A static code holds your link, WiFi details or number inside the pattern itself, so there is nothing for anyone to switch off.",
      "Make one for a shop counter, menu, visiting card or guest WiFi. Match the colours to your brand, then download a PNG for screens or an SVG that prints sharply at any size.",
    ],
    howTo: [
      "Choose what the code is for: a link, text, WiFi, WhatsApp or email.",
      "Fill in the details and watch the preview update.",
      "Set the size, colours and error correction.",
      "Download the PNG or SVG, then test it with your phone before printing.",
    ],
    faqs: [
      {
        question: "Do these QR codes expire?",
        answer:
          "No. The code itself has no end date or scan limit. A link code stops being useful only if the page it points to is moved or removed.",
      },
      {
        question: "How do I make a QR code for WiFi?",
        answer:
          "Choose WiFi, type the network name and password exactly as they are, and pick the security type. Guests scan the code and join without typing the password.",
      },
      {
        question: "How do I create a WhatsApp QR code with a message?",
        answer:
          "Choose WhatsApp, enter the number and add a message. Scanning opens a chat with the message already typed. Ten-digit Indian numbers get +91 automatically.",
      },
      {
        question: "Can I change the link after printing?",
        answer: "No. The link is part of the pattern, so a new link needs a new code. If it may change, point the code to a page you control and can redirect.",
      },
      {
        question: "Which error correction level should I choose?",
        answer:
          "Medium suits most uses. Pick High or Highest for stickers and outdoor signs that may get scratched. Higher levels make the pattern denser, so print it larger.",
      },
    ],
    related: ["password-generator", "image-converter", "base64-encoder-decoder"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    category: "security",
    primaryKeyword: "strong password generator",
    keywords: ["random password generator", "secure password generator", "16 character password", "password generator with symbols", "create strong password"],
    h1: "Strong Password Generator",
    title: "Strong Password Generator – Secure & Random (8–64 Chars)",
    description:
      "Generate strong random passwords with custom length and symbols. Free, no signup, and created in your browser, so they are never stored or sent.",
    trustBadge: "Generated Locally · Safe",
    action: "use the strong password generator",
    intro: [
      "People pick patterns: a name, a birth year, an @ in place of an a. Guessing software tries those first. A random password has no pattern to find, and extra length makes it much harder to guess.",
      "This generator uses your browser's cryptographic random source, the kind made for security work. Set the length and character types, leave out characters that look alike, or make five at once and choose one.",
    ],
    howTo: [
      "Set the length. 16 characters or more is a good choice for important accounts.",
      "Tick the character types that the website allows.",
      "Exclude look-alikes if you will ever type the password by hand.",
      "Copy the password and save it in a password manager.",
    ],
    faqs: [
      {
        question: "How long should a strong password be?",
        answer:
          "Use at least 12 characters, and 16 or more for email, banking and your password manager. Length helps more than swapping letters for symbols.",
      },
      {
        question: "Can anyone see the passwords made here?",
        answer: "They are created on your device and are not sent to us or saved. Once you close or reload the page they are gone, so copy yours first.",
      },
      {
        question: "What are look-alike characters?",
        answer: "Characters that are easy to confuse, such as capital I, small l and 1, or capital O and 0. Leaving them out helps when you read a password aloud or copy it from paper.",
      },
      {
        question: "What does the strength meter measure?",
        answer: "It estimates how many guesses a random password would take, based on its length and how many kinds of characters it draws from.",
      },
    ],
    related: ["qr-code-generator", "base64-encoder-decoder", "case-converter"],
  },

  /* ---------- Calculators ---------- */
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    category: "calculators",
    primaryKeyword: "loan emi calculator",
    keywords: ["emi calculator", "home loan emi calculator", "car loan emi calculator", "personal loan emi calculator", "loan interest calculator"],
    h1: "Loan & EMI Calculator",
    title: "EMI & Loan Calculator – Home, Car & Personal Loans",
    description:
      "Free EMI calculator for home, car and personal loans. See monthly EMI, total interest and a yearly breakdown in your browser, with no signup.",
    trustBadge: "Instant Breakdown · Free",
    action: "use the loan EMI calculator",
    intro: [
      "The EMI is the number lenders advertise, but total interest is what a loan really costs you. This calculator shows both, so a low monthly payment over a long tenure does not hide the bill.",
      "A year-by-year table splits your payments into principal and interest. In the early years most of the money goes to interest, which is why part-payments save the most when you make them early.",
    ],
    howTo: [
      "Enter the loan amount. Commas are fine, such as 25,00,000.",
      "Enter the yearly interest rate that your bank quoted.",
      "Set the tenure in years or months.",
      "Read the EMI, total interest and yearly table, then change a number to compare offers.",
    ],
    faqs: [
      {
        question: "How is EMI calculated?",
        answer:
          "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate and n is the number of months. This is the reducing-balance method that banks use for most loans.",
      },
      {
        question: "What is the EMI on a ₹25 lakh home loan for 20 years?",
        answer: "At 8.5% a year it is about ₹21,696 a month. You would pay about ₹27.07 lakh in interest over the full 20 years.",
      },
      {
        question: "Does a longer tenure save money?",
        answer: "No. It lowers the monthly payment but raises the total interest. Try the same loan at 15 and 20 years to see the difference.",
      },
      {
        question: "Why is my bank's EMI slightly different?",
        answer: "Banks may round the EMI, count days differently or add fees and insurance to the loan. Treat this result as a close estimate and check the loan offer.",
      },
    ],
    related: ["sip-calculator", "percentage-calculator", "gst-calculator"],
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "calculators",
    primaryKeyword: "gst calculator",
    keywords: ["gst calculator india", "reverse gst calculator", "gst inclusive calculator", "remove gst from price", "cgst sgst calculator"],
    h1: "GST Calculator",
    title: "GST Calculator – Add or Remove GST (India) Instantly",
    description:
      "Free GST calculator: add or remove GST at 5%, 12%, 18% and 28%. See the base price, tax split and total at once, with no signup.",
    trustBadge: "Inclusive & Exclusive",
    action: "use the GST calculator",
    intro: [
      "Taking 18% off a GST-inclusive price gives the wrong base amount, and it is a common billing mistake. Switch to Remove GST and the calculator works backwards correctly.",
      "It suits shopkeepers, freelancers and anyone checking a bill. Along with the total, you see the tax split into CGST and SGST for sales within a state.",
    ],
    howTo: [
      "Choose Add GST for a price before tax, or Remove GST for a price that includes it.",
      "Type the amount in rupees.",
      "Pick the GST rate: 5%, 12%, 18% or 28%.",
      "Read or copy the base price, tax and total.",
    ],
    faqs: [
      {
        question: "How do I remove GST from a total price?",
        answer: "Divide the total by 1 plus the rate. For ₹1,180 including 18% GST, 1,180 ÷ 1.18 = ₹1,000, so the GST is ₹180. The Remove GST mode does this for you.",
      },
      {
        question: "Are the 12% and 28% GST slabs still used?",
        answer:
          "India moved most goods and services to 5% and 18% on 22 September 2025, with 40% for some luxury and sin goods. The 12% and 28% options mainly help with older invoices. Check the current rate for your item before billing.",
      },
      {
        question: "What is the difference between CGST, SGST and IGST?",
        answer: "A sale within one state is taxed half as CGST and half as SGST. A sale between states is charged the full amount as IGST. The total tax is the same.",
      },
      {
        question: "How much is 18% GST on ₹1,000?",
        answer: "₹180, which makes the total ₹1,180. Within a state that is ₹90 CGST and ₹90 SGST.",
      },
    ],
    related: ["percentage-calculator", "emi-calculator", "sip-calculator"],
  },
  {
    slug: "sip-calculator",
    name: "SIP Calculator",
    category: "calculators",
    primaryKeyword: "sip calculator",
    keywords: ["sip return calculator", "mutual fund sip calculator", "monthly sip calculator", "sip investment calculator", "10000 sip for 10 years"],
    h1: "SIP Calculator",
    title: "SIP Calculator – Mutual Fund Return Estimator",
    description:
      "Estimate mutual fund SIP returns, invested amount and final value for any monthly contribution. Free and browser-based, with no signup.",
    trustBadge: "Free · No Login Needed",
    action: "use the SIP calculator",
    intro: [
      "A SIP puts a fixed amount into a mutual fund every month, and compounding does more of the work the longer you stay. See how much of the final value is your own money and how much is growth.",
      "Try a cautious return next to an optimistic one before you settle on a goal. Markets do not move in a straight line, so a range of outcomes is more useful than a single figure.",
    ],
    howTo: [
      "Enter the amount you plan to invest each month.",
      "Enter the yearly return you expect.",
      "Set how many years you will keep investing.",
      "Compare the total invested with the estimated returns.",
    ],
    faqs: [
      {
        question: "How much will a ₹10,000 SIP give in 10 years?",
        answer: "At an assumed 12% a year, about ₹23.23 lakh. You would have invested ₹12 lakh, so about ₹11.23 lakh is growth. Actual returns can be higher or lower.",
      },
      {
        question: "What formula does the SIP calculator use?",
        answer: "FV = P × ((1 + i)^n − 1) ÷ i × (1 + i), where P is the monthly amount, i is the yearly return divided by 12, and n is the number of months.",
      },
      {
        question: "Are SIP returns guaranteed?",
        answer: "No. Mutual funds are linked to markets and you can lose money. The figure here is a projection based on the rate you enter, not a promise or advice.",
      },
      {
        question: "Does it include tax and fund charges?",
        answer: "No. To allow for fund expenses, enter a slightly lower return. Capital gains tax depends on the type of fund and how long you hold it.",
      },
    ],
    related: ["emi-calculator", "percentage-calculator", "gst-calculator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    category: "calculators",
    primaryKeyword: "age calculator",
    keywords: ["age calculator by date of birth", "exact age calculator", "how old am i", "age in days", "next birthday countdown"],
    h1: "Age Calculator",
    title: "Age Calculator – Exact Age in Years, Months & Days",
    description:
      "Find your exact age from your date of birth, with total months, weeks and days and a next-birthday countdown. Free, with no signup.",
    trustBadge: "Exact DOB Breakdown",
    action: "use the age calculator",
    intro: [
      "Exam and job notices often ask for your age on a set cut-off date, not today. Enter that date and you get the exact years, months and days to write on the form.",
      "Leave the date on today for a quick answer to “how old am I?”. You also see the weekday you were born on, your age in total weeks and days, and how long until your next birthday.",
    ],
    howTo: [
      "Enter your date of birth.",
      "Leave the second date as today, or change it to a cut-off date.",
      "Read your age in years, months and days, with the totals below it.",
    ],
    faqs: [
      {
        question: "How do I calculate my age on a specific date?",
        answer: "Change “Age on this date” to the date you need, such as the cut-off in a recruitment notice. The result updates straight away.",
      },
      {
        question: "How many days old am I?",
        answer: "Enter your date of birth and look at Total days. It counts every calendar day since you were born, including leap days.",
      },
      {
        question: "How is age counted for someone born on 29 February?",
        answer: "In years without a 29 February, this calculator counts the birthday on 28 February. Some official rules use 1 March, so check the notice if a single day matters.",
      },
      {
        question: "Can I find out which day of the week I was born?",
        answer: "Yes. The Born on box shows the weekday together with your full date of birth.",
      },
    ],
    related: ["date-difference-calculator", "bmi-calculator", "percentage-calculator"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "calculators",
    footer: false,
    primaryKeyword: "percentage calculator",
    keywords: ["percentage increase calculator", "what is x percent of y", "percentage decrease", "marks percentage calculator", "discount percentage"],
    h1: "Percentage Calculator",
    title: "Percentage Calculator – % Of, Increase & Difference",
    description:
      "Solve \"what is X% of Y\", percentage increase, decrease and difference as you type, with the formulas explained. Free, with no signup.",
    trustBadge: "Instant · Formulas Explained",
    action: "use the percentage calculator",
    intro: [
      "Percentages come up in discounts, exam marks, salary hikes and tips, and each one needs a slightly different sum. Pick the question you have and the calculator applies the right one.",
      "When you find a percentage of a number, it also shows the number with that share added and taken away. That covers a price after a discount or a salary after a raise without a second step.",
    ],
    howTo: [
      "Pick a question: X% of a number, X as a % of Y, or % increase or decrease.",
      "Type your two numbers.",
      "Read the answer as you type, then copy it if you need it.",
    ],
    faqs: [
      {
        question: "How do I calculate X% of Y?",
        answer: "Divide the percentage by 100 and multiply by the number. For 18% of 2,500: 18 ÷ 100 × 2,500 = 450.",
      },
      {
        question: "How do I calculate percentage increase or decrease?",
        answer: "Subtract the old value from the new one, divide by the old value and multiply by 100. From 200 to 150 is (150 − 200) ÷ 200 × 100 = −25%, a 25% decrease.",
      },
      {
        question: "How do I work out my marks as a percentage?",
        answer: "Choose X as a % of Y, then enter the marks you scored and the total. 432 out of 600 is 432 ÷ 600 × 100 = 72%.",
      },
      {
        question: "Why does a 20% rise followed by a 20% fall not cancel out?",
        answer: "The fall is taken from a bigger number. 100 rises to 120, and 20% of 120 is 24, so you end at 96.",
      },
    ],
    related: ["gst-calculator", "emi-calculator", "bmi-calculator"],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "calculators",
    primaryKeyword: "bmi calculator",
    keywords: ["bmi calculator india", "bmi calculator kg cm", "bmi calculator lbs ft", "healthy weight for height", "body mass index"],
    h1: "BMI Calculator",
    title: "BMI Calculator – Free Check (lbs/ft & kg/cm)",
    description:
      "Free BMI calculator in metric (kg/cm) and imperial (lbs/ft) units. Get your result and healthy weight range in your browser, with no signup.",
    trustBadge: "Metric & Imperial Units",
    action: "use the BMI calculator",
    intro: [
      "Body Mass Index compares your weight with your height to give a quick sense of whether you are in a healthy range. Mix units freely: feet and inches for height with kilograms for weight works fine.",
      "Indian guidelines use lower cut-offs than the international ones, because health risks tend to begin at a lower BMI in South Asian adults. You see your category on both scales.",
    ],
    howTo: [
      "Choose your units for height and weight.",
      "Enter your height and weight.",
      "Check your BMI, your category and the healthy weight range for your height.",
    ],
    faqs: [
      {
        question: "What is a normal BMI in India?",
        answer: "Indian guidelines treat 18.5 to 22.9 as normal, 23 to 24.9 as overweight and 25 or more as obese. The international scale from the WHO sets those limits at 25 and 30.",
      },
      {
        question: "How is BMI calculated?",
        answer: "Divide your weight in kilograms by your height in metres squared. For 70 kg and 1.70 m: 70 ÷ (1.70 × 1.70) = 24.2.",
      },
      {
        question: "Is BMI accurate for athletes?",
        answer: "Not always. BMI cannot tell muscle from fat, so a muscular person can score as overweight. Waist size and a doctor's advice give a fuller picture.",
      },
      {
        question: "Can I use this BMI calculator for children?",
        answer: "No. Children and teenagers need charts that account for age and sex. These categories are for adults aged 18 and over, and do not apply during pregnancy.",
      },
    ],
    related: ["age-calculator", "percentage-calculator", "date-difference-calculator"],
  },
  {
    slug: "date-difference-calculator",
    name: "Date Difference Calculator",
    category: "calculators",
    footer: false,
    primaryKeyword: "days between two dates",
    keywords: ["date difference calculator", "date duration calculator", "business days between dates", "how many days until", "weeks between two dates"],
    h1: "Days Between Two Dates",
    title: "Days Between Two Dates – Date Duration Calculator",
    description:
      "Count days, weeks, months and business days between any two dates, with or without the last day. Free, with no signup.",
    trustBadge: "Includes Weekdays",
    action: "count the days between two dates",
    intro: [
      "Count the days left on a notice period, the length of a project or the nights in a trip without tapping through a calendar. Leap years and month lengths are handled for you.",
      "The same gap is shown as total days, as weeks, as years with months and days, and as weekdays from Monday to Friday. The start date is set to today, so counting down to an event takes one entry.",
    ],
    howTo: [
      "Set the start date, or leave it as today.",
      "Choose the end date.",
      "Tick the box if the last day should count too.",
      "Read the gap in days, weeks, months and weekdays.",
    ],
    faqs: [
      {
        question: "Should I include the end date?",
        answer: "Include it when both days are used, such as leave from Monday to Friday, which is 5 days. Leave it out to measure the gap, such as hotel nights.",
      },
      {
        question: "How many business days are there between two dates?",
        answer: "The Weekdays result counts Monday to Friday. Public holidays are not removed, because they differ by state and employer, so subtract those yourself.",
      },
      {
        question: "What if the end date is before the start date?",
        answer: "It still works. The calculator counts backwards and tells you the dates were the other way round.",
      },
      {
        question: "How many days are there from 1 January to 31 December?",
        answer: "364 days in a normal year and 365 in a leap year. Include the last day and it becomes 365 or 366.",
      },
    ],
    related: ["age-calculator", "percentage-calculator", "emi-calculator"],
  },

  /* ---------- Text & Dev ---------- */
  {
    slug: "word-counter",
    name: "Word Counter",
    category: "text",
    primaryKeyword: "word counter online",
    keywords: ["word counter", "character counter", "reading time calculator", "sentence counter", "count words in essay"],
    h1: "Word Counter Online",
    title: "Word & Character Counter – Reading Time Included",
    description:
      "Count words, characters, sentences and paragraphs, with reading and speaking time. Free, no signup, and your text stays in your browser.",
    trustBadge: "Live Count · Private",
    action: "use the word counter online",
    intro: [
      "Essays, SOPs, captions and meta descriptions all come with limits. Paste your draft and watch the counts change as you cut or add words.",
      "Speaking time helps you check whether a speech or video script fits its slot. Hindi and other Indian languages are counted too, including sentences that end with a danda (।).",
    ],
    howTo: [
      "Type in the box or paste your text.",
      "Read the live totals for words, characters, sentences and paragraphs.",
      "Check the reading and speaking time, then edit until it fits.",
    ],
    faqs: [
      {
        question: "Do spaces count as characters?",
        answer: "Both figures are shown. Characters includes spaces, which is how most social networks and forms count. The other figure leaves spaces out.",
      },
      {
        question: "How long does it take to read 1,000 words?",
        answer: "About 5 minutes at 200 words a minute. Reading the same text aloud takes nearly 8 minutes at 130 words a minute.",
      },
      {
        question: "How many words is a 5-minute speech?",
        answer: "About 650 words at a comfortable 130 words a minute. Aim for fewer if you plan to pause or take questions.",
      },
      {
        question: "Is my text saved anywhere?",
        answer: "No. The counting happens in your browser and the text is gone when you close the page, so keep your own copy.",
      },
    ],
    related: ["case-converter", "json-formatter", "base64-encoder-decoder"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    category: "text",
    footer: false,
    primaryKeyword: "case converter online",
    keywords: ["uppercase to lowercase", "title case converter", "sentence case converter", "camelcase converter", "snake case converter"],
    h1: "Case Converter Online",
    title: "Case Converter – UPPERCASE, lowercase & Title Case",
    description:
      "Fix accidental Caps Lock or format headlines in one click. Title Case, Sentence case, camelCase and lowercase, free in your browser, no signup.",
    trustBadge: "1-Click Copy · Free",
    action: "use the case converter online",
    intro: [
      "Typed a whole paragraph with Caps Lock on? Paste it here and turn it into normal sentences instead of typing it again.",
      "Writers get upper, lower, title and sentence case. Developers get camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE, applied line by line so a list of names stays a list.",
    ],
    howTo: [
      "Paste or type your text.",
      "Pick a style, such as Sentence case or camelCase.",
      "Press Copy result and paste it where you need it.",
    ],
    faqs: [
      {
        question: "How do I change uppercase to lowercase without retyping?",
        answer: "Paste the text and choose lowercase. For normal writing, Sentence case is often better because it keeps a capital at the start of each sentence.",
      },
      {
        question: "What is the difference between Title Case and Sentence case?",
        answer: "Title Case capitalises every word, as in a headline. Sentence case capitalises only the first word of each sentence and the word I.",
      },
      {
        question: "Does Sentence case keep names capitalised?",
        answer: "No. It cannot tell a name from an ordinary word, so check names, places and abbreviations such as GST after converting.",
      },
      {
        question: "When should I use snake_case or kebab-case?",
        answer: "snake_case is common for Python variables and database columns. kebab-case is common in web addresses and CSS class names.",
      },
    ],
    related: ["word-counter", "json-formatter", "password-generator"],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    category: "text",
    primaryKeyword: "json formatter and validator",
    keywords: ["json formatter", "json validator", "json beautifier", "json minifier", "remove trailing commas json"],
    h1: "JSON Formatter & Validator",
    title: "JSON Formatter & Validator – Private, 100% Client-Side",
    description:
      "Free JSON formatter to beautify, validate, minify and remove trailing commas. Browser-based, with no upload and no signup.",
    trustBadge: "Runs in Your Browser",
    action: "use the JSON formatter and validator",
    intro: [
      "API responses often contain tokens, emails and customer records, and pasting those into a site that sends them to a server is a risk. This formatter does its work in the page you already have open.",
      "It points to the line and column of the first error, and can clear out trailing commas left behind by hand edits. Long ID numbers keep every digit, where many formatters quietly round them.",
    ],
    howTo: [
      "Paste your JSON into the input box.",
      "Pick 2 spaces, 4 spaces, tabs or minify.",
      "If an error appears, go to the line and column shown and fix it.",
      "Copy the formatted result.",
    ],
    faqs: [
      {
        question: "Why is my JSON invalid?",
        answer: "The usual causes are single quotes, keys without quotes, a missing comma or a comma after the last item. The error message shows where the first problem is.",
      },
      {
        question: "How do I remove trailing commas from JSON?",
        answer: "Keep Remove trailing commas ticked. Commas before a closing } or ] are taken out, and commas inside text values are left alone.",
      },
      {
        question: "What does minifying JSON do?",
        answer: "It removes line breaks and extra spaces, so the file is smaller to send or store. The data stays the same.",
      },
      {
        question: "Can it format JSON with comments?",
        answer: "No. Standard JSON does not allow comments, so they are reported as errors. Remove them first.",
      },
      {
        question: "Why do other formatters change my long ID numbers?",
        answer: "JavaScript cannot hold whole numbers above about 9 quadrillion exactly, so many tools round them. This one rearranges your original text and leaves the digits as they are.",
      },
      {
        question: "Is this a free JSON formatter alternative?",
        answer:
          "Yes. It formats, validates and minifies JSON in your browser, with no signup and no upload. It works with pasted text and does not check JSON Schema, so use a code editor or a dedicated validator for that.",
      },
    ],
    related: ["base64-encoder-decoder", "case-converter", "word-counter"],
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    category: "text",
    footer: false,
    primaryKeyword: "base64 encode and decode",
    keywords: ["base64 encoder", "base64 decoder", "decode base64 to text", "url safe base64", "base64 utf-8"],
    h1: "Base64 Encode & Decode",
    title: "Base64 Encoder & Decoder – Fast & Private",
    description:
      "Encode or decode Base64 text free in your browser, including Unicode and URL-safe Base64. One-click copy, no upload and no signup.",
    trustBadge: "Client-Side · No Upload",
    action: "encode and decode Base64",
    intro: [
      "Base64 turns data into plain letters and digits, so it can pass through systems that only accept text, such as email headers, config files and API credentials. Convert in either direction as you type.",
      "Emoji, ₹ signs and Hindi text survive the round trip because everything is handled as UTF-8. The decoder also accepts the URL-safe variant and tells you when the data is a file rather than text.",
    ],
    howTo: [
      "Choose Encode or Decode.",
      "Paste your text or Base64 string.",
      "When encoding for a web address, tick URL-safe output.",
      "Copy the result.",
    ],
    faqs: [
      {
        question: "Is Base64 encryption?",
        answer: "No. Anyone can decode it in a second, so never use it to protect a password or secret. It only changes how the data is written.",
      },
      {
        question: "What is URL-safe Base64?",
        answer: "It replaces + with - and / with _, and drops the = signs at the end, because those characters have special meanings in web addresses.",
      },
      {
        question: "Why does Base64 end with = signs?",
        answer: "They are padding. Base64 works in groups of four characters, and = fills the last group when the data runs short.",
      },
      {
        question: "Can I decode a Base64 image here?",
        answer: "No, this tool works with text. If your Base64 holds an image or other file, you will see a message saying so instead of unreadable characters.",
      },
      {
        question: "How much bigger does Base64 make data?",
        answer: "About one third. Every 3 bytes become 4 characters.",
      },
    ],
    related: ["json-formatter", "password-generator", "qr-code-generator"],
  },
];

export const toolCategoryIds = Object.keys(toolCategories) as ToolCategoryId[];

export const getTool = (slug: string) => freeTools.find((tool) => tool.slug === slug);
