# Jusoor (جسور): SME credit analysis prototype

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

An Arabic, right-to-left interface showing how a credit analyst could review a small business's financing request: enter the request, look at indicators and cash-flow charts, and read a preliminary report. Built by a team of three for the Amad hackathon (Tuwaiq Academy and Alinma Bank), generative AI track.

**This repository is a front-end prototype. The analysis is simulated.** The score, charts and report text are sample values generated in the browser; the uploaded spreadsheet is not read and no AI model is called. `backend/` contains placeholder modules only.

## فكرة المشروع

من README الفريق الأصلي، وهي تصف المنتج المقصود:

> تستغرق دراسة طلبات تمويل المنشآت الصغيرة والمتوسطة وقتًا طويلًا بسبب كثرة البيانات التي يحتاج محلل الائتمان إلى مراجعتها يدويًا، مثل القوائم المالية، حركة الحساب البنكي، التدفقات النقدية، الالتزامات، ومبلغ التمويل المطلوب.

The intended flow is dashboard → new request → upload the financial workbook → indicators → Arabic report. Recommendations are deliberately preliminary (مؤهل، مؤهل بشروط، يحتاج مراجعة إضافية) and never a final approval or rejection.

## Screenshots

| Dashboard | New request |
|---|---|
| ![Dashboard with recent financing requests](docs/images/dashboard.png) | ![New financing request form](docs/images/new-request.png) |
| **Indicators** | **Report** |
| ![Readiness score, risk level and charts](docs/images/analysis.png) | ![Arabic preliminary credit report](docs/images/report.png) |

The names and figures shown are fictional.

## What is implemented

| Part | State |
|---|---|
| Dashboard, request form, indicators and report screens | Working UI |
| Arabic RTL layout, light and dark themes | Working |
| Passing the request between screens (`localStorage`) | Working |
| Reading the uploaded file, scoring, report generation | Simulated |
| FastAPI service and Gemini integration | Not implemented (stubs) |

The report screen states that it supports the analyst and is not a credit decision.

## Synthetic dataset

[`backend/data/`](backend/data) holds a synthetic workbook prepared for the project: 30 enterprises, 90 financial-statement rows, 720 monthly cash-flow rows and 5,280 bank transactions. It contains no real company data. The current code does not load it.

## Run it

Requires Node.js 20.9 or later.

```bash
cd frontend
npm install
npm run build
npm start            # http://localhost:3000
```

On the new request screen, choose **تحليل العينة التجريبية** (analyze the demo sample).

## Next steps

To make this a working system, the backend would need to parse the workbook with Pandas, compute explainable indicators, expose them through FastAPI, and only then use a language model to draft the report from those computed figures. Uploaded financial files would also need authentication, access control and retention rules.

## Team

- نواف المطرفي
- عبدالمنعم إبراهيم
- سلمان البحري

[The team's original Arabic README](https://github.com/llNawaf/Jusoor/blob/5d7991c/README.md) describes the planned system; where it differs from the table above, the table reflects the code in this repository.
