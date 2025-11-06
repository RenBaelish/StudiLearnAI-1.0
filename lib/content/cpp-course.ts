
import type { CourseSection, QuizQuestion } from './python-course'

interface CourseData {
  materials: CourseSection[]
  assessments: {
      id: string;
      title: string;
      description: string;
      questions: QuizQuestion[];
  }[]
}

const cppQuestions: QuizQuestion[] = [
  {
      title: "Pengenalan C++",
      question: "Objek stream apakah yang digunakan untuk mencetak output ke konsol di C++?",
      options: ["System.out.println", "cout", "print()", "printf()"],
      answer: "cout",
      explanation: "`std::cout` (bagian dari iostream) adalah objek standar untuk 'character output' di C++."
  },
  {
      title: "Variabel & Tipe Data",
      question: "Manakah cara yang benar untuk mendeklarasikan sebuah konstanta (nilai tetap) di C++ modern?",
      options: ["final int x = 10;", "let x = 10;", "const int x = 10;", "#define x 10"],
      answer: "const int x = 10;",
      explanation: "Kata kunci `const` digunakan untuk mendeklarasikan variabel yang nilainya tidak bisa diubah setelah inisialisasi."
  },
  {
      title: "Pointers",
      question: "Operator apakah yang digunakan untuk mendapatkan alamat memori (memory address) dari sebuah variabel?",
      options: ["*", "&", "->", "."],
      answer: "&",
      explanation: "Operator `&` (Address-of) mengembalikan alamat memori dari sebuah variabel."
  },
  {
      title: "Pointers",
      question: "Operator apakah yang digunakan untuk mengakses nilai yang ada di sebuah alamat memori (dereferencing a pointer)?",
      options: ["*", "&", "->", "."],
      answer: "*",
      explanation: "Operator `*` (Dereference) digunakan pada pointer untuk mengambil nilai yang ditunjuk oleh alamat memori tersebut."
  },
  {
      title: "OOP",
      question: "Di C++, bagaimana sebuah Class (misal: 'Sedan') mewarisi sifat dari Class lain (misal: 'Mobil')?",
      options: ["class Sedan extends Mobil", "class Sedan : public Mobil", "class Sedan implements Mobil", "class Sedan inherits Mobil"],
      answer: "class Sedan : public Mobil",
      explanation: "C++ menggunakan sintaks titik dua `:` diikuti oleh access specifier (seperti `public`) untuk pewarisan."
  },
  {
      title: "OOP",
      question: "Access modifier `private` berarti...",
      options: ["Hanya bisa diakses oleh class itu sendiri", "Bisa diakses oleh class itu dan turunannya", "Bisa diakses dari mana saja", "Hanya bisa diakses oleh 'admin'"],
      answer: "Hanya bisa diakses oleh class itu sendiri",
      explanation: "`private` adalah level enkapsulasi terkuat, di mana properti/metode hanya bisa diakses dari dalam class itu sendiri."
  },
  {
      title: "STL",
      question: "Struktur data di C++ Standard Template Library (STL) yang berfungsi sebagai array dinamis (seperti ArrayList di Java) adalah?",
      options: ["std::map", "std::list", "std::array", "std::vector"],
      answer: "std::vector",
      explanation: "`std::vector` adalah array dinamis yang paling umum digunakan di C++ untuk menyimpan koleksi elemen secara berurutan."
  }
];

const ujianQuestions: QuizQuestion[] = [
  ...cppQuestions,
  {
      title: "Memory Management",
      question: "Kata kunci apa yang digunakan untuk mengalokasikan memori secara dinamis di 'heap'?",
      options: ["malloc", "new", "create", "alloc"],
      answer: "new",
      explanation: "Di C++ modern, `new` digunakan untuk alokasi memori (misal: `int* p = new int;`), dan harus dipasangkan dengan `delete`."
  },
  {
      title: "OOP",
      question: "Apa itu 'Constructor'?",
      options: ["Sebuah metode untuk menghancurkan objek", "Sebuah metode yang namanya sama dengan class, dieksekusi saat objek dibuat", "Sebuah variabel global", "Sebuah pointer ke class"],
      answer: "Sebuah metode yang namanya sama dengan class, dieksekusi saat objek dibuat",
      explanation: "Constructor adalah metode khusus yang digunakan untuk menginisialisasi objek saat pertama kali dibuat."
  }
];


const courseData: CourseData = {
  materials: [
    {
      "id": "cpp-1-intro",
      "title": "1. Pengenalan & Kompilasi",
      "content": [
        {
          "type": "paragraph",
          "text": "C++ adalah bahasa pemrograman 'statically typed' yang sangat kuat dan berorientasi objek. Berbeda dengan Python atau Java, C++ dikompilasi (compiled) langsung menjadi kode mesin, membuatnya sangat cepat."
        },
        {
          "type": "paragraph",
          "text": "Anda memerlukan compiler seperti G++ (di Linux) atau MinGW (di Windows). Kode 'Hello World' standar menggunakan library `iostream`."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "#include <iostream>\n\nint main() {\n    // std::cout adalah objek untuk mencetak ke konsol\n    std::cout << \"Hello, C++!\" << std::endl;\n    return 0;\n}"
        },
        {
          "type": "code",
          "language": "bash",
          "code": "# Mengkompilasi\ng++ main.cpp -o program\n\n# Menjalankan\n./program"
        }
      ]
    },
    {
      "id": "cpp-2-types",
      "title": "2. Variabel & Tipe Data",
      "content": [
        {
          "type": "paragraph",
          "text": "Deklarasi variabel di C++ WAJIB menyertakan tipe datanya. Tipe data primitif yang umum adalah `int`, `double` (untuk desimal), `char` (karakter), dan `bool` (true/false)."
        },
        {
          "type": "paragraph",
          "text": "Gunakan `const` untuk membuat variabel menjadi konstanta (tidak bisa diubah)."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "#include <string>\n\nint main() {\n    int age = 25;\n    double price = 10.99;\n    bool isComplete = true;\n    std::string name = \"Budi\"; // String adalah bagian dari library standar\n\n    const double PI = 3.14159;\n    // PI = 3; // Ini akan error (karena const)\n}"
        }
      ]
    },
    {
      "id": "cpp-3-control",
      "title": "3. Kontrol Alur (If, For, While)",
      "content": [
        {
          "type": "paragraph",
          "text": "Sintaks kontrol alur di C++ identik dengan Java atau C. Menggunakan `if-else` dan `switch` untuk kondisional, serta `for` dan `while` untuk perulangan."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "int num = 10;\n\nif (num > 5) {\n    std::cout << \"Lebih besar dari 5\";\n} else {\n    std::cout << \"5 atau lebih kecil\";\n}\n\n// Loop 'for' standar\nfor (int i = 0; i < 3; i++) {\n    std::cout << i << std::endl;\n}"
        }
      ]
    },
    {
      "id": "cpp-4-functions",
      "title": "4. Fungsi (Functions)",
      "content": [
        {
          "type": "paragraph",
          "text": "Fungsi di C++ harus didefinisikan dengan tipe data kembalian (return type). Jika tidak mengembalikan apa-apa, gunakan `void`."
        },
        {
          "type": "paragraph",
          "text": "Di C++, ada pemisahan antara Deklarasi (di file `.h`) dan Definisi (di file `.cpp`), meskipun untuk program sederhana bisa disatukan."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "// Deklarasi & Definisi fungsi\nint add(int a, int b) {\n    return a + b;\n}\n\nvoid greet(std::string name) {\n    std::cout << \"Halo, \" << name;\n}\n\nint main() {\n    int result = add(5, 3);\n    greet(\"Alex\");\n}"
        }
      ]
    },
    {
      "id": "cpp-5-pointers",
      "title": "5. Pointers & Referensi",
      "content": [
        {
          "type": "paragraph",
          "text": "Ini adalah konsep paling penting di C++. Pointer adalah variabel yang menyimpan alamat memori variabel lain."
        },
        {
          "type": "paragraph",
          "text": "1. `&` (Address-of): Mendapatkan alamat memori. `int x = 10; int* ptr = &x;`"
        },
        {
          "type": "paragraph",
          "text": "2. `*` (Dereference): Mendapatkan nilai di alamat itu. `std::cout << *ptr; // Akan cetak 10`"
        },
        {
          "type": "paragraph",
          "text": "Pointers sangat penting untuk manajemen memori manual (`new` dan `delete`) dan untuk 'pass-by-reference'."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "// Fungsi ini mengubah 'value' asli\nvoid addTen(int* numPtr) {\n    *numPtr = *numPtr + 10;\n}\n\nint main() {\n    int myValue = 20;\n    addTen(&myValue); // Kirim alamatnya\n    std::cout << myValue; // Output: 30\n}"
        }
      ]
    },
    {
      "id": "cpp-6-oop",
      "title": "6. OOP: Class & Objek",
      "content": [
        {
          "type": "paragraph",
          "text": "C++ adalah bahasa OOP. Anda menggunakan kata kunci `class` untuk membuat 'blueprint'. Secara default, semua properti di class adalah `private`."
        },
        {
          "type": "paragraph",
          "text": "`public:`: Bisa diakses dari luar. `private:`: Hanya bisa diakses dari dalam class."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "class Dog {\nprivate:\n    int age;\n\npublic:\n    // Constructor\n    Dog(int startAge) {\n        age = startAge;\n    }\n\n    // Method\n    void bark() {\n        std::cout << \"Woof!\";\n    }\n};\n\nint main() {\n    Dog myDog(5); // Membuat objek\n    myDog.bark();\n    // myDog.age = 10; // Error! 'age' adalah private\n}"
        }
      ]
    },
    {
      "id": "cpp-7-stl",
      "title": "7. STL (Standard Template Library)",
      "content": [
        {
          "type": "paragraph",
          "text": "Jangan buat struktur data Anda sendiri. C++ menyediakan STL, sebuah koleksi template yang kaya."
        },
        {
          "type": "paragraph",
          "text": "1. `std::vector`: Array dinamis (paling umum)."
        },
        {
          "type": "paragraph",
          "text": "2. `std::map`: Key-value (seperti Dictionary)."
        },
        {
          "type": "paragraph",
          "text": "3. `std::string`: Teks (Anda sudah menggunakannya)."
        },
        {
          "type": "code",
          "language": "cpp",
          "code": "#include <vector>\n#include <map>\n#include <string>\n\nint main() {\n    // Vector (Array dinamis)\n    std::vector<int> numbers;\n    numbers.push_back(10);\n    numbers.push_back(20);\n\n    // Map (Key-Value)\n    std::map<std::string, int> scores;\n    scores[\"Alice\"] = 100;\n}"
        }
      ]
    }
  ],

  assessments: [
    {
      "id": "cpp-latihan",
      "title": "Kumpulan Latihan",
      "description": "Perkuat konsep dasar C++, dari sintaks, pointers, hingga OOP.",
      "questions": cppQuestions
    },
    {
      "id": "cpp-ujian",
      "title": "Ujian Akhir",
      "description": "Uji pengetahuan C++ Anda, termasuk manajemen memori dan STL.",
      "questions": ujianQuestions
    },
  ],
}

export default courseData
