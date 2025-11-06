# StudiPlan.ai

[![Hackathon Badge](https://img.shields.io/badge/Hackathon-Blackbox%20x%20PNJ-blueviolet)](https://www.blackbox.ai/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-black?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-black?logo=tailwindcss)](https://tailwindcss.com/)

Platform perencanaan belajar cerdas yang dirancang untuk membantu mahasiswa dan profesional menyusun rencana pembelajaran yang efektif. Proyek ini dibuat sebagai submisi untuk **Hackathon Blackbox x PNJ**.

**StudiPlan.ai** menyediakan kursus interaktif dan chatbot perencana belajar yang didukung oleh data materi lokal, memungkinkan pembuatan jadwal belajar kustom lengkap dengan tanggal, metode, dan tautan langsung ke materi.

---

## 🚀 Fitur Utama

- **🤖 Chatbot Perencana Belajar:** Membuat rencana belajar dinamis berdasarkan pilihan materi (Python, Go, Java, C++), durasi, dan tipe user (Mahasiswa, Pekerja).  
- **📚 Kursus Interaktif:** Materi pembelajaran lengkap untuk Python, Golang, Java, dan C++ dengan navigasi sidebar *scroll-spy*.  
- **🧠 Kuis Interaktif:** Setiap kursus dilengkapi dengan bank soal interaktif yang memberikan *feedback* dan penjelasan instan.  
- **🔍 Pencarian Cerdas:** Fitur pencarian *full-text* yang memindai semua konten kursus (judul dan paragraf) untuk menemukan materi yang relevan.  
- **🔗 Integrasi Penuh:** Rencana belajar yang dibuat oleh chatbot menyertakan *link* langsung ke bagian materi kursus yang sesuai.  
- **📱 Desain Responsif:** Dibangun *mobile-first* dengan Tailwind CSS dan shadcn/ui.  
- **🌐 100% Statis:** Tidak ada API eksternal atau database. Semua logika (chatbot & pencarian) ditangani oleh Next.js API Routes yang membaca dari file konten `.ts` lokal.  

---

## 🛠️ Teknologi yang Digunakan

- **Framework:** Next.js 14 (App Router)  
- **Bahasa:** TypeScript  
- **Styling:** Tailwind CSS  
- **Komponen UI:** shadcn/ui  
- **Animasi:** Framer Motion  
- **Syntax Highlighting:** `react-syntax-highlighter`  
- **Linting/Formatting:** ESLint, Prettier  

---

## 📦 Cara Setup & Instalasi

Proyek ini **tidak memerlukan API Key eksternal** atau file `.env` untuk berjalan.

### 1. Prasyarat

Pastikan Anda memiliki [Node.js](https://nodejs.org/) (v18 atau lebih baru) dan `npm` (atau `yarn`/`pnpm`) terinstal.

### 2. Kloning Repositori

```bash
git clone https://github.com/username-anda/nama-repo-anda.git
cd nama-repo-anda
```
### 3. Instalasi Dependensi

```bash
npm install
# atau
yarn install
# atau
pnpm install
```

### 4. Menjalankan Server Development

```bash
npm run dev
```
## 🤖 Penggunaan Blackbox.ai

Proyek ini sangat bergantung pada **Blackbox.ai VSCode Extension** sebagai asisten AI utama selama pengembangan:

- **Generasi Kode:** Membantu membuat boilerplate awal untuk komponen React (.tsx), seperti `QuizCard` dan `ContentRenderer`, beserta styling Tailwind-nya.  
- **Refactoring & Debugging:** Membantu melakukan refactor logika. Contohnya, saat mengubah API chatbot dari fetch eksternal menjadi generator lokal, AI membantu menyusun helper function (misal `generatePlan`) dan memperbaiki error TypeScript kompleks.  
- **Penulisan Konten:** Membantu menulis dan menyusun sebagian besar konten materi kursus dan bank soal (terutama Java & C++), mempercepat proses pengisian data.  

---

## 👤 Author

**Raffi Rabbani Widyputra**

- GitHub: [@RenBaelish](https://github.com/RenBaelish)  
- LinkedIn: [Raffi Rabbani Widyputra](https://linkedin.com/in/Raffi-Rabbani-Widyputra)

