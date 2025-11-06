
type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string }

export interface CourseSection {
  id: string
  title: string
  content: ContentBlock[]
}

export interface QuizQuestion {
  title: string
  question: string
  options: string[]
  answer: string
  explanation: string
}

export interface AssessmentData {
  id: string
  title: string
  description: string
  questions: QuizQuestion[]
}

export interface CourseData {
  materials: CourseSection[]
  assessments: AssessmentData[]
}

const pythonQuestions: QuizQuestion[] = [
    {
        title: "Pengenalan Python",
        question: "Library Python manakah yang sangat mendasar dan menyediakan Array N-Dimensi untuk komputasi numerik?",
        options: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
        answer: "NumPy",
        explanation: "NumPy adalah fondasi komputasi numerik berkecepatan tinggi di Python, terutama melalui objek ndarray."
    },
    {
        title: "Tipe Data",
        question: "Tipe data manakah yang akan dihasilkan dari ekspresi `5 / 2` di Python?",
        options: ["Integer (int)", "String (str)", "Float (float)", "Boolean (bool)"],
        answer: "Float (float)",
        explanation: "Operator pembagian tunggal (/) di Python selalu menghasilkan nilai Float (yaitu 2.5), meskipun operand-nya adalah Integer."
    },
    {
        title: "Operator",
        question: "Apa hasil dari ekspresi `2  3`?",
        options: ["6", "8", "9", "5"],
        answer: "8",
        explanation: "Operator  adalah operator Pangkat. 2  3 berarti 2 dipangkatkan 3, hasilnya 8."
    },
    {
        title: "Kondisional",
        question: "Apa kata kunci yang digunakan untuk menguji kondisi kedua atau kondisi alternatif setelah kondisi `if` pertama di Python?",
        options: ["else if", "when", "elif", "case"],
        answer: "elif",
        explanation: "Di Python, `elif` adalah kependekan dari 'else if' dan digunakan untuk menguji kondisi tambahan jika kondisi if sebelumnya bernilai False."
    },
    {
        title: "Looping",
        question: "Pernyataan manakah yang akan menyebabkan perulangan (loop) segera menghentikan iterasi saat ini dan langsung melanjutkan ke iterasi berikutnya?",
        options: ["break", "pass", "continue", "return"],
        answer: "continue",
        explanation: "`continue` melompati sisa kode di dalam blok loop untuk iterasi saat ini, tetapi perulangan akan berlanjut ke iterasi berikutnya."
    },
    {
        title: "Struktur Data",
        question: "Struktur data koleksi manakah yang bersifat mutable (dapat diubah) dan memastikan bahwa semua elemen di dalamnya unik?",
        options: ["List", "Tuple", "Dictionary", "Set"],
        answer: "Set",
        explanation: "Set bersifat mutable (dapat ditambah/dihapus) dan secara otomatis menghilangkan elemen duplikat (unik)."
    },
    {
        title: "Dictionary",
        question: "Apa yang digunakan untuk mengakses nilai di dalam Dictionary Python?",
        options: ["Indeks angka (dimulai dari 0)", "Kunci (Key)", "Metode .get_value()", "Nama Variabel"],
        answer: "Kunci (Key)",
        explanation: "Item dalam Dictionary diakses menggunakan Kunci (Key), bukan indeks angka seperti pada List."
    },
    {
        title: "Fungsi",
        question: "Kata kunci Python yang digunakan untuk mengembalikan nilai dari sebuah fungsi kepada pemanggilnya adalah?",
        options: ["print", "def", "return", "exit"],
        answer: "return",
        explanation: "Kata kunci `return` digunakan untuk mengembalikan nilai dari sebuah fungsi kepada pemanggilnya."
    },
    {
        title: "OOP",
        question: "Metode khusus yang secara otomatis dijalankan saat sebuah objek baru dibuat (diinisialisasi) dari sebuah Kelas adalah?",
        options: ["def run(self):", "def start():", "def __init__(self):", "def main():"],
        answer: "def __init__(self):",
        explanation: "Metode `__init__(self)` adalah konstruktor di Python, yang berjalan saat objek baru dibuat."
    },
    {
        title: "NumPy",
        question: "Objek data utama yang disediakan oleh library NumPy untuk komputasi yang efisien adalah?",
        options: ["List", "Dictionary", "ndarray (Array N-Dimensi)", "DataFrame"],
        answer: "ndarray (Array N-Dimensi)",
        explanation: "NumPy menyediakan objek `ndarray` untuk operasi numerik yang sangat cepat dan efisien."
    },
    {
        title: "Pandas",
        question: "Struktur data 2-Dimensi Pandas yang paling sering digunakan untuk menyimpan data tabular (seperti tabel Excel) adalah?",
        options: ["Series", "Tuple", "DataFrame", "Numpy Array"],
        answer: "DataFrame",
        explanation: "DataFrame adalah objek 2D utama Pandas yang digunakan untuk merepresentasikan data berkolom dan berbaris (tabular)."
    },
];

const ujianQuestions: QuizQuestion[] = [
    ...pythonQuestions,
    {
        title: "Tipe Data",
        question: "Manakah yang merupakan tipe data Boolean yang benar di Python?",
        options: ["'True'", "true", "True", "1"],
        answer: "True",
        explanation: "Nilai Boolean harus diawali dengan huruf besar: `True` atau `False`."
    },
    {
        title: "Operator",
        question: "Apa output dari ekspresi `not (10 > 5 and 4 < 2)`?",
        options: ["True", "False", "Error", "1"],
        answer: "True",
        explanation: "Ekspresi di dalam kurung `(True and False)` bernilai `False`. Operator `not` membalik `False` menjadi `True`."
    },
    {
        title: "Fungsi",
        question: "Apa yang terjadi jika variabel didefinisikan di dalam fungsi dan Anda mencoba mengaksesnya di luar fungsi?",
        options: ["Nilainya akan menjadi Global", "Program akan Error (NameError)", "Nilainya akan tetap Null", "Nilainya akan ditampilkan"],
        answer: "Program akan Error (NameError)",
        explanation: "Variabel yang didefinisikan di dalam fungsi bersifat Lokal, dan mencoba mengaksesnya di luar *scope* akan menghasilkan `NameError`."
    },
    {
        title: "Struktur Data",
        question: "Kunci (Key) di dalam Dictionary Python harus bersifat:",
        options: ["Dapat diubah (Mutable)", "Unik dan Immutable", "Terurut (Ordered)", "Duplikat"],
        answer: "Unik dan Immutable",
        explanation: "Kunci harus Unik untuk identifikasi dan harus Immutable (seperti string atau tuple) agar nilainya tidak berubah saat digunakan sebagai hash."
    },
];


const courseData: CourseData = {
  materials: [
    {
      "id": "py-1-intro",
      "title": "1. Pengenalan & Setup",
      "content": [
        {
          "type": "paragraph",
          "text": "Python adalah bahasa pemrograman tingkat tinggi yang interpreter, berorientasi objek, dan dikembangkan oleh Guido van Rossum. Bahasa ini sangat populer di bidang Data Science, Web Development, dan Otomatisasi karena desainnya yang menekankan keterbacaan kode (readability) dan sintaks yang bersih. Anaconda adalah distribusi Python yang disarankan untuk Data Science."
        },
        {
            "type": "paragraph",
            "text": "Perintah dasar Python untuk menampilkan teks ke layar adalah `print()`."
        },
        {
          "type": "code",
          "language": "python",
          "code": "print(\"Hello, Nitedemy!\")"
        },
        {
          "type": "paragraph",
          "text": "Anda bisa menginstal library menggunakan package manager pip."
        },
        {
          "type": "code",
          "language": "bash",
          "code": "pip install pandas\npip install numpy",
        },
      ],
    },
    {
      "id": "py-2-data-types",
      "title": "2. Tipe Data & Variabel",
      "content": [
        {
          "type": "paragraph",
          "text": "Variabel adalah nama yang digunakan untuk merujuk ke lokasi memori tempat nilai disimpan. Di Python, tipe data ditentukan secara otomatis saat Anda memberikan nilai. Aturan penamaan variabel harus dimulai dengan huruf atau garis bawah (_), dan tidak boleh menggunakan kata kunci Python."
        },
        {
          "type": "paragraph",
          "text": "Tipe data primitif utama meliputi: String (str) untuk teks, Integer (int) untuk bilangan bulat, Float (float) untuk bilangan desimal, dan Boolean (bool) untuk nilai kebenaran (True/False)."
        },
        {
          "type": "code",
          "language": "python",
          "code": "nama = \"Budi\"      # str\numur = 25          # int\ntinggi = 175.5      # float\nis_aktif = True   # bool\n\nprint(type(tinggi)) # Output: <class 'float'>"
        },
      ],
    },
    {
      "id": "py-3-operators",
      "title": "3. Operator & Ekspresi",
      "content": [
        { "type": "paragraph", "text": "Operator adalah simbol khusus untuk melakukan operasi. Ekspresi adalah kombinasi operator dan operand yang menghasilkan nilai." },
        { "type": "paragraph", "text": "Operator Aritmatika meliputi: `+` (Penjumlahan), `-` (Pengurangan), `*` (Perkalian), `/` (Pembagian Float), `//` (Pembagian Bulat), `%` (Sisa Bagi/Modulus), dan `` (Pangkat)." },
        { "type": "paragraph", "text": "Operator Perbandingan (Relasi) seperti `==`, `!=`, `>`, `<`, `>=`, `<=` menghasilkan nilai Boolean (True/False)." },
        { "type": "paragraph", "text": "Operator Logika (`and`, `or`, `not`) digunakan untuk menggabungkan atau membalik kondisi Boolean." },
        {
          "type": "code",
          "language": "python",
          "code": "hasil = 11 // 4         # Hasil: 2\nstatus = (5 > 3) and (10 == 10) # Hasil: True",
        },
      ],
    },
    {
      "id": "py-4-conditionals",
      "title": "4. Kondisional (If-Else)",
      "content": [
        { "type": "paragraph", "text": "Kondisional memungkinkan program menjalankan blok kode tertentu hanya jika kondisi yang diberikan bernilai True. Struktur wajib diakhiri dengan titik dua (:) dan blok kode harus di-indentasi." },
        { "type": "paragraph", "text": "Struktur yang umum adalah If Tunggal, If-Else (menjalankan kode alternatif), dan If-Elif-Else (menguji banyak kondisi secara berurutan)." },
        {
          "type": "code",
          "language": "python",
          "code": "nilai = 85\n\nif nilai > 90:\n    print(\"Sangat Baik\")\nelif nilai > 80:\n    print(\"Baik\")\nelse:\n    print(\"Cukup\")",
        },
      ],
    },
    {
      "id": "py-5-looping",
      "title": "5. Looping (For & While)",
      "content": [
        { "type": "paragraph", "text": "Looping digunakan untuk mengulangi blok kode. For digunakan untuk mengulangi kode sejumlah item dalam urutan (iterable), seringkali menggunakan fungsi `range()`. While mengulang kode selama kondisi True." },
        { "type": "paragraph", "text": "Anda dapat mengontrol loop menggunakan `break` (menghentikan total loop) dan `continue` (melompati iterasi saat ini)." },
        {
          "type": "code",
          "language": "python",
          "code": "# Contoh Loop For\nfor i in range(3):\n    print(i)\n\n# Contoh Loop While dengan break\nangka = 0\nwhile True:\n    if angka == 2: break\n    print(angka)\n    angka += 1",
        },
      ],
    },
    {
      "id": "py-6-collections",
      "title": "6. List, Tuple, Set",
      "content": [
        { "type": "paragraph", "text": "Ini adalah struktur data koleksi untuk menyimpan banyak nilai:" },
        { "type": "paragraph", "text": "1. List []: Terurut, dapat diubah (Mutable), diizinkan duplikat. Diakses melalui indeks angka." },
        { "type": "paragraph", "text": "2. Tuple (): Terurut, TIDAK dapat diubah (Immutable), diizinkan duplikat." },
        { "type": "paragraph", "text": "3. Set {}: TIDAK terurut, dapat diubah (Mutable), TIDAK diizinkan duplikat (unik)." },
        {
          "type": "code",
          "language": "python",
          "code": "my_list = [10, 20]\nmy_list.append(30)\n\nmy_tuple = (1, 2)\n\nmy_set = {1, 2, 2}\nprint(my_set) # Output: {1, 2}",
        },
      ],
    },
    {
      "id": "py-7-dictionary",
      "title": "7. Dictionary",
      "content": [
        { "type": "paragraph", "text": "Dictionary adalah struktur data yang menyimpan data dalam pasangan Kunci-Nilai (Key-Value). Dictionary bersifat tidak terurut, dapat diubah (Mutable), dan Kunci harus unik dan Immutable." },
        { "type": "paragraph", "text": "Nilai diakses menggunakan Kunci di dalam kurung siku `[]`. Metode umum termasuk `keys()`, `values()`, dan `items()`." },
        {
          "type": "code",
          "language": "python",
          "code": "profil = {\"nama\": \"Rudi\", \"usia\": 30}\nprint(profil[\"usia\"]) # Mengakses nilai\nprofil[\"usia\"] = 31   # Mengubah nilai",
        },
      ],
    },
    {
      "id": "py-8-functions",
      "title": "8. Fungsi (Function)",
      "content": [
        { "type": "paragraph", "text": "Fungsi adalah blok kode terorganisir yang melakukan tugas spesifik, meningkatkan modularitas dan reusability. Fungsi didefinisikan menggunakan kata kunci `def`." },
        { "type": "paragraph", "text": "Fungsi dapat menerima parameter (input) dan mengembalikan nilai menggunakan kata kunci `return`. Variabel di dalam fungsi bersifat Lokal." },
        {
          "type": "code",
          "language": "python",
          "code": "def tambah(a, b):\n    return a + b\n\nhasil = tambah(5, 3) # hasil = 8",
        },
      ],
    },
    {
      "id": "py-9-oop",
      "title": "9. OOP Dasar",
      "content": [
            { "type": "paragraph", "text": "OOP berfokus pada Objek, yang merupakan instans dari Kelas (Blueprint). Kelas berisi data (Atribut) dan kode (Metode). Metode khusus `__init__(self)` digunakan untuk inisialisasi objek." },
            { "type": "paragraph", "text": "Pilar utama OOP meliputi Encapsulation, Abstraction, Inheritance, dan Polymorphism." },
            {
          "type": "code",
          "language": "python",
          "code": "class Mobil:\n    def __init__(self, warna):\n        self.warna = warna\n\n    def get_warna(self):\n        return self.warna\n\nmobil_saya = Mobil(\"Merah\")\nprint(mobil_saya.get_warna()) # Output: Merah",
          },
        ],
    },
    {
      "id": "py-10-numpy",
      "title": "10. Library NumPy",
      "content": [
        { "type": "paragraph", "text": "NumPy (Numerical Python) adalah library fundamental yang menyediakan objek Array N-dimensi (`ndarray`) untuk komputasi numerik. Array NumPy lebih cepat dari List Python karena Vektorisasi dan homogenitas (tipe data seragam)." },
        { "type": "paragraph", "text": "Operasi matematika di NumPy dilakukan secara elemen per elemen (vektorisasi)." },
        {
          "type": "code",
          "language": "python",
          "code": "import numpy as np\n\na = np.array([10, 20, 30])\nhasil = a * 2 # Hasil: [20 40 60]\n\nprint(a.shape) # Ukuran dimensi",
        },
      ],
    },
    {
      "id": "py-11-pandas",
      "title": "11. Library Pandas",
      "content": [
        { "type": "paragraph", "text": "Pandas adalah library paling penting untuk analisis data dan manipulasi data terstruktur. Struktur data kuncinya adalah Series (1D/kolom) dan DataFrame (2D/tabel). Pandas digunakan untuk membaca data (e.g., `pd.read_csv()`), filtering, dan grouping." },
        { "type": "paragraph", "text": "Fungsi penting untuk Data Cleaning termasuk `df.info()` (melihat ringkasan data) dan `df.fillna()` (mengisi nilai hilang)." },
        {
          "type": "code",
          "language": "python",
          "code": "import pandas as pd\n\ndata = {'Usia': [25, 30, 22]}\ndf = pd.DataFrame(data)\n\nfilter_usia = df[df['Usia'] > 25]",
        },
      ],
    },
  ],

  assessments: [
    {
      "id": "py-latihan",
      "title": "Kumpulan Latihan",
      "description": "Perkuat konsep dasar pemrograman Python dan library Data Science dengan soal interaktif.",
      "questions": pythonQuestions
    },
    {
      "id": "py-ujian",
      "title": "Ujian Akhir",
      "description": "Uji pengetahuan Python Anda secara berwaktu dan komprehensif. Waktu terbatas!",
      "questions": ujianQuestions
    },
  ],
}

export default courseData
