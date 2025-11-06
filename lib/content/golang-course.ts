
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

const golangQuestions: QuizQuestion[] = [
  {
      title: "Pengenalan Go",
      question: "Apa perintah untuk menjalankan file Go dan langsung melihat hasilnya?",
      options: ["go build", "go run", "go test", "go install"],
      answer: "go run",
      explanation: "`go run` mengkompilasi dan menjalankan file Go dalam satu langkah, cocok untuk development."
  },
  {
      title: "Variabel",
      question: "Manakah cara yang paling umum dan singkat untuk mendeklarasikan DAN menginisialisasi variabel di dalam fungsi Go?",
      options: ["var nama string = \"Budi\"", "nama := \"Budi\"", "nama = \"Budi\"", "string nama = \"Budi\""],
      answer: "nama := \"Budi\"",
      explanation: "Operator `:=` (Short Variable Declaration) adalah cara idiomatik di Go untuk mendeklarasikan dan memberi nilai variabel secara bersamaan di dalam fungsi."
  },
  {
      title: "Tipe Data",
      question: "Apa perbedaan utama antara Array dan Slice di Go?",
      options: ["Array bisa diubah, Slice tidak", "Array untuk angka, Slice untuk string", "Array memiliki panjang tetap (fixed-length), Slice memiliki panjang dinamis", "Tidak ada perbedaan"],
      answer: "Array memiliki panjang tetap (fixed-length), Slice memiliki panjang dinamis",
      explanation: "Array di Go memiliki ukuran yang ditentukan saat kompilasi, sedangkan Slice adalah wrapper dinamis di atas Array."
  },
  {
      title: "Looping",
      question: "Apa satu-satunya kata kunci (keyword) untuk looping yang ada di Go?",
      options: ["while", "loop", "foreach", "for"],
      answer: "for",
      explanation: "Go hanya memiliki satu konstruksi loop, yaitu `for`. Ini bisa digunakan untuk loop standar, 'while-loop', atau 'infinite-loop'."
  },
  {
      title: "Fungsi",
      question: "Bagaimana cara sebuah fungsi di Go mengembalikan DUA nilai (sebuah integer dan sebuah error)?",
      options: ["func myFunc() (int, error)", "func myFunc(int, error)", "func myFunc() int, error", "Go tidak bisa mengembalikan dua nilai"],
      answer: "func myFunc() (int, error)",
      explanation: "Go secara native mendukung multiple return values, yang didefinisikan di dalam kurung setelah parameter fungsi."
  },
  {
      title: "Structs",
      question: "Bagaimana Anda mendefinisikan sebuah 'blueprint' untuk data kustom (seperti 'Class' di bahasa lain) di Go?",
      options: ["Gunakan 'class'", "Gunakan 'interface'", "Gunakan 'struct'", "Gunakan 'map'"],
      answer: "Gunakan 'struct'",
      explanation: "`struct` adalah tipe data komposit yang mengelompokkan field-field data menjadi satu unit."
  },
  {
      title: "Concurrency",
      question: "Kata kunci apa yang digunakan untuk menjalankan sebuah fungsi secara bersamaan (concurrently) di thread ringan?",
      options: ["async", "thread", "go", "start"],
      answer: "go",
      explanation: "Kata kunci `go` (diikuti pemanggilan fungsi, misal: `go myFunc()`) akan menjalankan fungsi tersebut di sebuah 'Goroutine'."
  },
  {
      title: "Concurrency",
      question: "Bagaimana cara Goroutine berkomunikasi satu sama lain secara aman?",
      options: ["Menggunakan 'Channels'", "Menggunakan 'Global Variables'", "Menggunakan 'Mutex'", "A dan C benar"],
      answer: "A dan C benar",
      explanation: "Cara paling idiomatik adalah menggunakan 'Channels' (Chan), namun 'Mutex' (dari package sync) juga digunakan untuk mengunci data bersama."
  }
];

const ujianQuestions: QuizQuestion[] = [
  ...golangQuestions,
  {
      title: "Pointers",
      question: "Simbol apa yang digunakan untuk mendapatkan alamat memori dari sebuah variabel?",
      options: ["*", "&", "#", "$"],
      answer: "&",
      explanation: "Operator `&` (ampersand) digunakan untuk mendapatkan alamat memori (pointer) dari sebuah variabel."
  },
  {
      title: "Interfaces",
      question: "Bagaimana sebuah 'struct' di Go bisa 'mengimplementasikan' sebuah 'interface'?",
      options: ["Dengan kata kunci 'implements'", "Dengan mendaftarkannya ke interface", "Secara otomatis, jika struct memiliki semua metode yang dibutuhkan interface", "Dengan kata kunci 'inherits'"],
      answer: "Secara otomatis, jika struct memiliki semua metode yang dibutuhkan interface",
      explanation: "Go menggunakan implementasi interface secara implisit (duck typing). Jika sebuah tipe memiliki metode yang cocok, ia otomatis memenuhi interface tersebut."
  }
];


const courseData: CourseData = {
  materials: [
    {
      "id": "go-1-intro",
      "title": "1. Pengenalan & Setup",
      "content": [
        {
          "type": "paragraph",
          "text": "Go (atau Golang) adalah bahasa pemrograman yang dibuat oleh Google. Dikenal karena kesederhanaan, efisiensi, dan dukungan kuat untuk concurrency (Goroutines dan Channels)."
        },
        {
          "type": "paragraph",
          "text": "Untuk memulai, instal Go dari situs resminya (go.dev). Kita akan menggunakan `fmt.Println` untuk mencetak ke konsol."
        },
        {
          "type": "code",
          "language": "go",
          "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, Go!\")\n}"
        },
        {
          "type": "code",
          "language": "bash",
          "code": "go run main.go"
        }
      ]
    },
    {
      "id": "go-2-variables",
      "title": "2. Variabel & Tipe Data",
      "content": [
        {
          "type": "paragraph",
          "text": "Go adalah bahasa yang 'statically typed'. Anda bisa menggunakan `var` untuk deklarasi, atau `:=` untuk deklarasi singkat di dalam fungsi."
        },
        {
          "type": "code",
          "language": "go",
          "code": "func main() {\n    // Deklarasi standar\n    var age int = 30\n\n    // Deklarasi singkat (paling umum)\n    name := \"Budi\"\n    isReady := true\n\n    fmt.Println(name, age, isReady)\n}"
        }
      ]
    },
    {
      "id": "go-3-collections",
      "title": "3. Array, Slice, & Map",
      "content": [
        { "type": "paragraph", "text": "Go memiliki tiga struktur data koleksi utama:" },
        { "type": "paragraph", "text": "1. Array: Ukuran tetap (fixed-size). Jarang digunakan secara langsung." },
        { "type": "paragraph", "text": "2. Slice: Dinamis dan jauh lebih umum. Ini adalah 'view' dari array." },
        { "type": "paragraph", "text": "3. Map: Pasangan Key-Value (seperti Dictionary di Python)." },
        {
          "type": "code",
          "language": "go",
          "code": "// Slice (dinamis)\nmySlice := []string{\"Apel\", \"Jeruk\"}\nmySlice = append(mySlice, \"Mangga\")\n\n// Map (Key-Value)\nmyMap := make(map[string]int)\nmyMap[\"usia\"] = 25"
        }
      ]
    },
    {
      "id": "go-4-control-flow",
      "title": "4. Kontrol Alur (If & For)",
      "content": [
        { "type": "paragraph", "text": "Go sangat minimalis. Hanya ada `if/else` dan `switch` untuk kondisional, dan HANYA `for` untuk looping (tidak ada 'while')." },
        {
          "type": "code",
          "language": "go",
          "code": "if age > 18 {\n    fmt.Println(\"Dewasa\")\n} else {\n    fmt.Println(\"Anak-anak\")\n}\n\n// Loop 'for' standar\nfor i := 0; i < 5; i++ {\n    fmt.Println(i)\n}\n\n// 'for' yang bertindak seperti 'while'\nsum := 1\nfor sum < 100 {\n    sum += sum\n}"
        }
      ]
    },
    {
      "id": "go-5-functions",
      "title": "5. Fungsi (Functions)",
      "content": [
        { "type": "paragraph", "text": "Fungsi di Go dapat mengembalikan lebih dari satu nilai. Ini adalah pola umum untuk mengembalikan nilai dan 'error' secara bersamaan." },
        {
          "type": "code",
          "language": "go",
          "code": "package main\n\nimport (\n    \"fmt\"\n    \"errors\"\n)\n\n// Fungsi ini mengembalikan (string, error)\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"tidak bisa dibagi nol\")\n    }\n    return a / b, nil // 'nil' berarti tidak ada error\n}\n\nfunc main() {\n    if res, err := divide(10, 2); err == nil {\n        fmt.Println(\"Hasil:\", res)\n    }\n}"
        }
      ]
    },
    {
      "id": "go-6-structs",
      "title": "6. Structs",
      "content": [
        { "type": "paragraph", "text": "Go tidak memiliki 'Class'. Sebagai gantinya, Go menggunakan 'Struct' untuk mengelompokkan data. Metode (Method) dapat dilampirkan ke struct." },
        {
          "type": "code",
          "language": "go",
          "code": "type Person struct {\n    Name string\n    Age  int\n}\n\n// Ini adalah 'Method' yang terikat ke 'Person'\nfunc (p Person) Greet() {\n    fmt.Println(\"Halo, nama saya\", p.Name)\n}\n\nfunc main() {\n    p1 := Person{Name: \"Alex\", Age: 40}\n    p1.Greet()\n}"
        }
      ]
    },
    {
      "id": "go-7-pointers",
      "title": "7. Pointers",
      "content": [
        { "type": "paragraph", "text": "Pointers menyimpan alamat memori dari variabel. Di Go, ini digunakan untuk mengizinkan fungsi memodifikasi nilai aslinya, atau untuk efisiensi." },
        { "type": "paragraph", "text": "`&` mengambil alamat, `*` mengambil nilai di alamat itu (dereferencing)." },
        {
          "type": "code",
          "language": "go",
          "code": "func addFive(num *int) {\n    *num = *num + 5 // Modifikasi nilai aslinya\n}\n\nfunc main() {\n    x := 10\n    addFive(&x) // Kirim alamat memori x\n    fmt.Println(x) // Output: 15\n}"
        }
      ]
    },
    {
      "id": "go-8-interfaces",
      "title": "8. Interfaces",
      "content": [
        { "type": "paragraph", "text": "Interfaces di Go adalah kumpulan tanda tangan (signature) metode. Sebuah tipe (misal: struct) mengimplementasikan interface secara implisit (otomatis) jika ia memiliki semua metode yang dibutuhkan." },
        {
          "type": "code",
          "language": "go",
          "code": "// Interface\ntype Shape interface {\n    Area() float64\n}\n\n// Tipe\ntype Rectangle struct {\n    Width  float64\n    Height float64\n}\n\n// Implementasi (otomatis)\nfunc (r Rectangle) Area() float64 {\n    return r.Width * r.Height\n}"
        }
      ]
    },
    {
      "id": "go-9-goroutines",
      "title": "9. Goroutines",
      "content": [
        { "type": "paragraph", "text": "Goroutine adalah 'thread' yang sangat ringan yang dikelola oleh Go runtime. Untuk menjalankan fungsi di goroutine baru, cukup gunakan kata kunci `go`." },
        {
          "type": "code",
          "language": "go",
          "code": "import (\n    \"fmt\"\n    \"time\"\n)\n\nfunc sayHello() {\n    fmt.Println(\"Halo dari Goroutine!\")\n}\n\nfunc main() {\n    go sayHello() // Jalankan di background\n    fmt.Println(\"Halo dari Main!\")\n\n    time.Sleep(1 * time.Second) // Tunggu agar goroutine selesai\n}"
        }
      ]
    },
    {
      "id": "go-10-channels",
      "title": "10. Channels",
      "content": [
        { "type": "paragraph", "text": "Channels adalah pipa (pipe) yang digunakan untuk komunikasi antar Goroutine. Ini adalah cara yang aman untuk mengirim dan menerima data." },
        {
          "type": "code",
          "language": "go",
          "code": "func main() {\n    // Buat channel untuk string\n    messages := make(chan string)\n\n    // Goroutine mengirim data ke channel\n    go func() {\n        messages <- \"ping\"\n    }()\n\n    // Main thread menerima data dari channel\n    msg := <-messages\n    fmt.Println(msg) // Output: ping\n}"
        }
      ]
    }
  ],

  assessments: [
    {
      "id": "go-latihan",
      "title": "Kumpulan Latihan",
      "description": "Perkuat konsep dasar Go, dari sintaks, struct, hingga concurrency.",
      "questions": golangQuestions
    },
    {
      "id": "go-ujian",
      "title": "Ujian Akhir",
      "description": "Uji pengetahuan Go Anda secara komprehensif, termasuk pointers dan interface.",
      "questions": ujianQuestions
    },
  ],
}

export default courseData
