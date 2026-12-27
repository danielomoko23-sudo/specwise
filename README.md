# SpecWise

SpecWise helps beginner PC users understand their computer hardware, check software requirements and see upgrade suggestions.

**Live app:** https://specwise-tau.vercel.app

## Features
- Type in PC details or upload a Windows DxDiag report
- Plain-language explanation of each part
- Check Blender, Visual Studio Code and Adobe Photoshop requirements
- Rule-based upgrade suggestions
- Save and delete PC profiles in your browser
- Download a PDF report

## Privacy
Reports are read inside your browser and are not uploaded. Saved profiles stay in your browser.

## Limitations
- Only English DxDiag text reports are supported
- Processor performance is not compared
- Storage space is not checked
- Meeting minimum requirements does not guarantee good performance

## Built with
React, TypeScript, Vite, Tailwind CSS, Lucide React, jsPDF, Vercel

## Run it on your computer
You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Author
Daniel Omoko