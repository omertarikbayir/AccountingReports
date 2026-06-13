# Accounting Reports | Muhasebe Raporlama Sistemi

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![Recharts](https://img.shields.io/badge/Recharts-2.12-orange.svg)](https://recharts.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-yellow.svg)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 🇹🇷 Türkçe | 🇬🇧 English | React 18 | TypeScript | Recharts | Tailwind CSS

---

## 🇹🇷 Türkçe

### Proje Özeti

**Accounting Reports**, modern işletmelerin finansal verilerini görselleştirmek, raporlamak ve analiz etmek için geliştirilmiş profesyonel bir dashboard uygulamasıdır. İnteraktif grafikler, özelleştirilebilir rapor oluşturucu, PDF export, çoklu para birimi desteği ve rol tabanlı erişim kontrolü sunar.

### Kullanım Senaryoları

- Finansal verilerin görselleştirilmesi ve analizi
- Gelir/gider takibi ve bütçe planlaması
- Özelleştirilebilir raporlama ve PDF ihracatı
- Farklı para birimlerinde finansal raporlama
- Rol tabanlı erişim ile güvenli veri gösterimi

### Kullanılan Teknolojiler

| Teknoloji | Sürüm | Amaç |
|-----------|-------|------|
| React | 18.3 | UI kütüphanesi |
| TypeScript | 5.2 | Tip güvenliği |
| Vite | 5.x | Hızlı geliştirme ve build |
| Recharts | 2.12 | İnteraktif finansal grafikler |
| Tailwind CSS | 3.4 | Responsive modern UI |
| date-fns | 3.6 | Tarih manipülasyonu |
| jsPDF + html2canvas | - | Profesyonel PDF export |
| Axios | 1.6 | HTTP client ve API entegrasyonu |
| Lucide React | 0.378 | Modern ikon seti |
| React Hot Toast | 2.4 | Kullanıcı bildirimleri |

### Proje Yapısı

```
AccountingReports/
│   .gitignore
│   index.html
│   package-lock.json
│   package.json
│   postcss.config.js
│   README.md
│   tailwind.config.js
│   tsconfig.app.json
│   tsconfig.json
│   tsconfig.node.json
│   vite.config.ts
│
├───dist/                         # Derleme çıktısı (.gitignore ile dışarıda)
│
├───node_modules/                 # Bağımlılıklar (.gitignore ile dışarıda)
│
├───public/
│       favicon.svg
│       icons.svg
│
└───src/
    │   App.css
    │   App.tsx
    │   index.css
    │   main.tsx
    │
    ├───assets/
    │       hero.png
    │       react.svg
    │       vite.svg
    │
    ├───components/
    │   ├───Charts/               # Recharts wrapper'ları
    │   ├───ReportBuilder/        # Özelleştirilebilir rapor oluşturucu
    │   ├───Filters/              # Tarih filtresi, para birimi seçici
    │   └───Export/               # PDF export bileşenleri
    │
    ├───services/
    │       api.ts                # Axios instance ve mock API
    │
    ├───test/
    │       App.test.tsx
    │       setup.ts
    │
    └───types/
            index.ts              # TypeScript interface'leri
```

### Özellikler

| Özellik | Açıklama |
|---------|----------|
| ✅ **İnteraktif Finansal Grafikler** | Recharts ile gelir/gider, bilanço, trend grafikleri |
| ✅ **Rapor Oluşturucu** | Sürükle-bırak ile özelleştirilebilir rapor builder |
| ✅ **PDF Export** | jsPDF + html2canvas ile profesyonel PDF rapor çıktısı |
| ✅ **Tarih Aralığı Filtreleme** | Date range picker ile esnek filtreleme |
| ✅ **Multi-Currency Desteği** | USD, EUR, TRY anlık dönüşüm |
| ✅ **Responsive Tasarım** | Mobil, tablet, desktop uyumlu |
| ✅ **Role-Based Access Control** | Admin / Analyst / Viewer rolleri |
| ✅ **REST API Entegrasyonu** | Axios ile mock backend (gerçek API'ye hazır) |

### Hızlı Başlangıç

#### 1. Projeyi Klonla

```bash
git clone https://github.com/omertarikbayir/AccountingReports.git
cd AccountingReports
```

#### 2. Bağımlılıkları Yükle

```bash
npm install
```

#### 3. Geliştirme Sunucusunu Başlat

```bash
npm run dev
```

#### 4. Production Build

```bash
npm run build
```

### Rapor Oluşturucu Kullanımı

```typescript
// Rapor builder örneği
const reportFields = [
  { id: 'revenue', label: 'Gelir', type: 'number' },
  { id: 'expenses', label: 'Gider', type: 'number' },
  { id: 'profit', label: 'Kar', type: 'number' },
  { id: 'margin', label: 'Marj', type: 'percentage' }
];

// Kullanıcı seçtiği alanlarla özel rapor oluşturur
const generateCustomReport = (selectedFields: string[]) => {
  return reportData.filter(field => selectedFields.includes(field.id));
};
```

### PDF Export Kullanımı

```typescript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const exportToPDF = async (elementId: string) => {
  const element = document.getElementById(elementId);
  const canvas = await html2canvas(element);
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
  pdf.save('report.pdf');
};
```

### API Kullanımı (Axios)

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Finansal verileri getir
const fetchFinancialData = async (startDate: string, endDate: string) => {
  const response = await api.get('/financial-data', {
    params: { startDate, endDate }
  });
  return response.data;
};
```

### Gelecek Geliştirmeler

- [ ] Gerçek backend entegrasyonu (Node.js + MongoDB/PostgreSQL)
- [ ] JWT ile güvenli kimlik doğrulama
- [ ] Redux Toolkit ile merkezi state yönetimi
- [ ] WebSocket ile gerçek zamanlı veri güncellemeleri
- [ ] Excel export desteği (XLSX)
- [ ] Gelişmiş filtreleme ve arama
- [ ] Dark mode desteği

---

## 🇬🇧 English

### Project Summary

**Accounting Reports** is a professional dashboard application developed for visualizing, reporting and analyzing financial data of modern businesses. It features interactive charts, customizable report builder, PDF export, multi-currency support and role-based access control.

### Use Cases

- Financial data visualization and analysis
- Revenue/expense tracking and budget planning
- Customizable reporting and PDF export
- Financial reporting in different currencies
- Role-based secure data display

### Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3 | UI library |
| TypeScript | 5.2 | Type safety |
| Vite | 5.x | Fast development & build |
| Recharts | 2.12 | Interactive financial charts |
| Tailwind CSS | 3.4 | Responsive modern UI |
| date-fns | 3.6 | Date manipulation |
| jsPDF + html2canvas | - | Professional PDF export |
| Axios | 1.6 | HTTP client & API integration |

### Quick Start

```bash
# Clone repository
git clone https://github.com/omertarikbayir/AccountingReports.git
cd AccountingReports

# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

### Features

| Feature | Description |
|---------|-------------|
| ✅ **Interactive Financial Charts** | Revenue/expense, balance, trend charts with Recharts |
| ✅ **Report Builder** | Drag-and-drop customizable report builder |
| ✅ **PDF Export** | Professional PDF reports with jsPDF + html2canvas |
| ✅ **Date Range Filtering** | Flexible filtering with date range picker |
| ✅ **Multi-Currency Support** | USD, EUR, TRY real-time conversion |
| ✅ **Responsive Design** | Mobile, tablet, desktop compatible |
| ✅ **Role-Based Access Control** | Admin / Analyst / Viewer roles |
| ✅ **REST API Integration** | Axios with mock backend (ready for real API) |

---

## 📝 Notlar | Notes

- Bu proje **production-ready** seviyesinde tasarlanmıştır | This project is designed as **production-ready**
- Mock API kullanılmıştır, gerçek API entegrasyonu için `services/api.ts` düzenlenmelidir | Mock API is used, edit `services/api.ts` for real API integration
- PDF export için **jsPDF** ve **html2canvas** kütüphaneleri kullanılmıştır | **jsPDF** and **html2canvas** libraries used for PDF export

---

## 📄 Lisans | License

MIT License - detaylar için [LICENSE](LICENSE) dosyasına bakın | See [LICENSE](LICENSE) file for details.

---

**Modern, responsive, production-ready accounting reporting dashboard.**  
**Modern, responsive ve production-ready muhasebe raporlama dashboard'u.**