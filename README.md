# جسور | Jusoor

<div align="center">

## منصة ذكاء اصطناعي توليدي لدعم تحليل الملاءة الائتمانية للمنشآت الصغيرة والمتوسطة

**Jusoor** is a Generative AI credit analysis assistant that helps credit analysts review SME financing requests using financial statements, bank account movement, credit indicators, and an Arabic AI-generated report.

</div>

---

## Overview

**جسور** هو نموذج أولي لمنصة تساعد محلل الائتمان في دراسة طلبات تمويل المنشآت الصغيرة والمتوسطة.

يقوم النظام باستقبال بيانات المنشأة وملف القوائم المالية وحركة الحساب البنكي، ثم يعرض مؤشرات مالية رئيسية، درجة جاهزية ائتمانية، مستوى المخاطر، وتقرير ملاءة ائتمانية باللغة العربية.

> **Important:** Jusoor does not approve or reject financing requests.  
> The platform supports the credit analyst, while the final financing decision remains with the financial institution.

---

## Problem

تواجه المنشآت الصغيرة والمتوسطة تحديًا في الحصول على التمويل بسبب طول إجراءات دراسة الطلبات وصعوبة مراجعة البيانات المالية يدويًا.

عادةً يحتاج محلل الائتمان إلى مراجعة:

- القوائم المالية
- حركة الحساب البنكي
- التدفقات النقدية
- الالتزامات الشهرية
- الضمانات
- مبلغ التمويل المطلوب
- قدرة المنشأة على السداد

هذه العملية قد تستغرق وقتًا طويلًا وتؤثر على سرعة اتخاذ القرار.

---

## Solution

يوفر **جسور** تجربة رقمية تساعد محلل الائتمان على تحويل البيانات المالية إلى مؤشرات واضحة وتقرير مبدئي قابل للمراجعة.

The platform supports the analyst by:

- Creating a new SME financing request
- Uploading a synthetic financial dataset
- Extracting financial and bank movement indicators
- Calculating a credit readiness score
- Displaying risk level and preliminary recommendation
- Generating a structured Arabic creditworthiness report using Generative AI

---

## Key Features

- Arabic RTL user interface
- Professional credit analyst dashboard
- New credit request form
- Excel upload for financial statements and bank account movement
- Analysis progress steps
- Credit readiness score
- Risk level and preliminary recommendation
- Revenue and cash flow charts
- Supporting evidence details
- Arabic creditworthiness report
- Light and dark mode
- Generative AI report generation
- Fallback Arabic report template if AI key is not available

---

## Technologies Used

- Synthetic SME Dataset
- Open Banking Mock Data
- Python backend analysis logic
- Pandas for data cleaning and metrics
- FastAPI for backend APIs
- Frontend–backend connection
- Generative AI / LLM API for Arabic report generation

---

## Demo Flow

```text
لوحة التحكم
→ طلب جديد
→ إدخال بيانات المنشأة
→ رفع ملف Excel
→ عرض تفاصيل القوائم المالية وحركة الحساب البنكي
→ تحليل الملف المرفوع
→ عرض مؤشرات الملاءة الائتمانية
→ توليد تقرير الملاءة الائتمانية
