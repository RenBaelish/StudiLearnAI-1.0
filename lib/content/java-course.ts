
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

const javaQuestions: QuizQuestion[] = [
  {
      title: "Pengenalan Java",
      question: "Apa singkatan dari JVM, yang memungkinkan Java berjalan di sistem operasi apa pun?",
      options: ["Java Virtual Machine", "Java Very-fast Machine", "Java Verified Module", "Java Visual Machine"],
      answer: "Java Virtual Machine",
      explanation: "JVM (Java Virtual Machine) adalah inti dari prinsip 'Write Once, Run Anywhere' (WORA) Java."
  },
  {
      title: "Tipe Data",
      question: "Apa perbedaan utama antara `int` dan `Integer` di Java?",
      options: ["Tidak ada beda", "`int` lebih cepat", "`int` adalah tipe data primitif, `Integer` adalah Class (Wrapper)", "`Integer` hanya untuk angka besar"],
      answer: "`int` adalah tipe data primitif, `Integer` adalah Class (Wrapper)",
      explanation: "Tipe primitif (diawali huruf kecil) disimpan langsung, sedangkan Wrapper Class (diawali huruf besar) adalah objek yang memiliki method."
  },
  {
      title: "Variabel",
      question: "Kata kunci apa yang digunakan untuk mendeklarasikan variabel yang nilainya TIDAK bisa diubah (konstanta)?",
      options: ["static", "const", "final", "locked"],
      answer: "final",
      explanation: "Kata kunci `final` membuat variabel menjadi 'read-only' setelah diinisialisasi."
  },
  {
      title: "OOP",
      question: "Kata kunci apa yang digunakan untuk mewarisi sifat dari sebuah Class ke Class lain?",
      options: ["inherits", "super", "extends", "implements"],
      answer: "extends",
      explanation: "`extends` digunakan untuk inheritance (pewarisan), sedangkan `implements` digunakan untuk interface."
  },
  {
      title: "OOP",
      question: "Metode khusus di dalam Class yang namanya SAMA dengan nama Class dan dieksekusi saat objek dibuat disebut?",
      options: ["Method", "Constructor", "Initializer", "Polymorphism"],
      answer: "Constructor",
      explanation: "Constructor (misal: `public Car() { ... }`) adalah metode yang dipanggil saat Anda melakukan `new Car()`."
  },
  {
      title: "Access Modifier",
      question: "Access modifier manakah yang membuat sebuah properti atau method hanya bisa diakses DARI DALAM class itu sendiri?",
      options: ["public", "protected", "private", "default"],
      answer: "private",
      explanation: "`private` adalah level akses paling ketat, digunakan untuk enkapsulasi."
  },
  {
      title: "Collections",
      question: "Struktur data collection manakah yang paling efisien untuk menyimpan data unik (tanpa duplikat)?",
      options: ["ArrayList", "LinkedList", "HashSet", "HashMap"],
      answer: "HashSet",
      explanation: "`Set` (dan implementasinya, `HashSet`) secara otomatis memastikan bahwa semua elemen di dalamnya adalah unik."
  },
  {
      title: "Exception Handling",
      question: "Blok kode apa yang SELALU dieksekusi setelah blok `try` (baik terjadi error ataupun tidak)?",
      options: ["catch", "finally", "done", "always"],
      answer: "finally",
      explanation: "Blok `finally` digunakan untuk melepaskan sumber daya (seperti menutup file) terlepas dari apakah error terjadi atau tidak."
  }
];

const ujianQuestions: QuizQuestion[] = [
  ...javaQuestions,
  {
      title: "OOP",
      question: "Apa yang dimaksud dengan 'Polymorphism'?",
      options: ["Kemampuan satu objek untuk memiliki banyak bentuk/sifat", "Proses menyembunyikan data (encapsulation)", "Proses mewarisi sifat (inheritance)", "Sebuah tipe error"],
      answer: "Kemampuan satu objek untuk memiliki banyak bentuk/sifat",
      explanation: "Polymorphism (misalnya, method overriding) memungkinkan objek dari class turunan diperlakukan sebagai objek dari class induknya, tetapi dengan perilaku yang spesifik."
  },
  {
      title: "Static",
      question: "Apa arti dari kata kunci `static` pada sebuah method atau variabel?",
      options: ["Nilainya konstan", "Method itu cepat", "Method/variabel itu milik Class, bukan milik objek (instance)", "Hanya bisa diakses oleh 'admin'"],
      answer: "Method/variabel itu milik Class, bukan milik objek (instance)",
      explanation: "Anda bisa memanggil static method (misal: `Math.random()`) tanpa harus membuat objek `new Math()` terlebih dahulu."
  }
];


const courseData: CourseData = {
  materials: [
    {
      "id": "java-1-intro",
      "title": "1. Pengenalan & JVM",
      "content": [
        {
          "type": "paragraph",
          "text": "Java adalah bahasa pemrograman 'statically typed' dan 'object-oriented' (berorientasi objek) yang sangat populer. Kekuatan utamanya adalah 'Write Once, Run Anywhere' (WORA) berkat Java Virtual Machine (JVM)."
        },
        {
          "type": "paragraph",
          "text": "JVM bertindak sebagai lapisan abstraksi antara kode Java Anda dan sistem operasi, memungkinkan file `.class` yang sama berjalan di Windows, Mac, dan Linux."
        },
        {
          "type": "code",
          "language": "java",
          "code": "// 'main' adalah titik masuk untuk semua program Java.\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}"
        }
      ]
    },
    {
      "id": "java-2-types",
      "title": "2. Tipe Data Primitif & Objek",
      "content": [
        {
          "type": "paragraph",
          "text": "Java memiliki dua jenis tipe data: Primitif dan Objek (Reference)."
        },
        {
          "type": "paragraph",
          "text": "1. Primitif: Disimpan langsung di memori (stack). Contoh: `int` (angka bulat), `double` (desimal), `char` (karakter), `boolean` (true/false)."
        },
        {
          "type": "paragraph",
          "text": "2.  Objek:  Disimpan di 'heap' dan dirujuk oleh pointer. Contoh: `String`, `ArrayList`, atau class apa pun yang Anda buat."
        },
        {
          "type": "code",
          "language": "java",
          "code": "// Tipe Primitif\nint age = 25;\ndouble pi = 3.14;\nboolean isJavaFun = true;\n\n// Tipe Objek (Reference)\nString greeting = \"Hello World\";\n// 'Integer' adalah Wrapper Class untuk 'int'\nInteger totalScore = 100;"
        }
      ]
    },
    {
      "id": "java-3-control",
      "title": "3. Kontrol Alur",
      "content": [
        {
          "type": "paragraph",
          "text": "Struktur kontrol Java mirip dengan bahasa C. Anda menggunakan `if-else` untuk kondisional, dan `for`, `while`, serta `do-while` untuk perulangan."
        },
        {
          "type": "code",
          "language": "java",
          "code": "int score = 85;\n\nif (score > 90) {\n    System.out.println(\"A\");\n} else if (score > 80) {\n    System.out.println(\"B\");\n} else {\n    System.out.println(\"C\");\n}\n\n// Loop 'for' standar\nfor (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}\n\n// Loop 'while'\nint count = 0;\nwhile (count < 2) {\n    System.out.println(\"Counting...\");\n    count++;\n}"
        }
      ]
    },
    {
      "id": "java-4-oop-intro",
      "title": "4. OOP: Class & Objek",
      "content": [
        {
          "type": "paragraph",
          "text": "Java adalah bahasa yang berpusat pada OOP.  Class  adalah 'blueprint' atau cetakan.  Objek  adalah 'instance' atau hasil nyata dari cetakan tersebut."
        },
        {
          "type": "paragraph",
          "text": "Sebuah Class terdiri dari  fields (variabel/data) dan methods (fungsi/perilaku)."
        },
        {
          "type": "code",
          "language": "java",
          "code": "// 1. Mendefinisikan Class (Blueprint)\npublic class Car {\n    // Fields (Data)\n    String color;\n\n    // Constructor (Metode khusus saat objek dibuat)\n    public Car(String color) {\n        this.color = color;\n    }\n\n    // Method (Perilaku)\n    public void startEngine() {\n        System.out.println(\"Engine started!\");\n    }\n}\n\n// 2. Membuat Objek (Instance)\nCar myCar = new Car(\"Red\");\nmyCar.startEngine(); // Memanggil method"
        }
      ]
    },
    {
      "id": "java-5-oop-concepts",
      "title": "5. OOP: Enkapsulasi & Pewarisan",
      "content": [
        {
          "type": "paragraph",
          "text": "Enkapsulasi adalah praktik menyembunyikan data (fields) menggunakan `private` dan hanya memperlihatkannya melalui method 'getter' dan 'setter'."
        },
        {
          "type": "paragraph",
          "text": "Pewarisan (Inheritance) memungkinkan sebuah class (child) mewarisi fields dan methods dari class lain (parent) menggunakan kata kunci `extends`."
        },
        {
          "type": "code",
          "language": "java",
          "code": "// Parent Class\nclass Vehicle {\n    protected String brand = \"Tesla\"; // protected bisa diakses child\n}\n\n// Child Class (mewarisi Vehicle)\nclass ElectricCar extends Vehicle {\n    private int batteryLevel = 100;\n\n    // Getter untuk data 'private'\n    public int getBatteryLevel() {\n        return this.batteryLevel;\n    }\n}\n\nElectricCar modelS = new ElectricCar();\nSystem.out.println(modelS.brand); // \"Tesla\" (dari parent)\nSystem.out.println(modelS.getBatteryLevel()); // 100 (dari child)"
        }
      ]
    },
    {
      "id": "java-6-collections",
      "title": "6. Java Collections Framework",
      "content": [
        {
          "type": "paragraph",
          "text": "Java menyediakan framework yang kuat untuk mengelola koleksi data. Tiga yang paling penting adalah:"
        },
        {
          "type": "paragraph",
          "text": "1. List: Koleksi terurut, boleh duplikat. (Implementasi umum: `ArrayList`)."
        },
        {
          "type": "paragraph",
          "text": "2. Set: Koleksi unik, tidak boleh duplikat. (Implementasi umum: `HashSet`)."
        },
        {
          "type": "paragraph",
          "text": "3. Map: Koleksi Key-Value. (Implementasi umum: `HashMap`)."
        },
        {
          "type": "code",
          "language": "java",
          "code": "import java.util.List;\nimport java.util.ArrayList;\nimport java.util.Map;\nimport java.util.HashMap;\n\n// List\nList<String> names = new ArrayList<>();\nnames.add(\"Alice\");\nnames.add(\"Bob\");\n\n// Map\nMap<String, Integer> scores = new HashMap<>();\nscores.put(\"Alice\", 90);\nscores.put(\"Bob\", 85);"
        }
      ]
    },
    {
      "id": "java-7-exceptions",
      "title": "7. Penanganan Eksepsi (Error)",
      "content": [
        {
          "type": "paragraph",
          "text": "Saat terjadi error (misalnya, mencoba membaca file yang tidak ada), Java akan 'melempar' sebuah Eksepsi. Kita menanganinya menggunakan blok `try-catch-finally`."
        },
        {
          "type": "code",
          "language": "java",
          "code": "try {\n    // Kode yang mungkin gagal\n    int result = 10 / 0; // Ini akan melempar ArithmeticException\n} catch (ArithmeticException e) {\n    // Tangani error di sini\n    System.out.println(\"Error: Tidak bisa dibagi nol!\");\n} finally {\n    // Kode ini SELALU dijalankan\n    System.out.println(\"Proses selesai.\");\n}"
        }
      ]
    }
  ],

  assessments: [
    {
      "id": "java-latihan",
      "title": "Kumpulan Latihan",
      "description": "Perkuat konsep dasar Java, dari sintaks, OOP, hingga Collections.",
      "questions": javaQuestions
    },
    {
      "id": "java-ujian",
      "title": "Ujian Akhir",
      "description": "Uji pengetahuan Java Anda secara komprehensif, termasuk konsep OOP dan Exception.",
      "questions": ujianQuestions
    },
  ],
}

export default courseData
