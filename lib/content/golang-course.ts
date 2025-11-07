import type {
  CourseData as BaseCourseData,
  CourseSection as BaseCourseSection,
  AssessmentData as BaseAssessmentData,
} from "@/lib/types";


export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; code: string };

export interface QuizQuestion {
  title: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}


/** Extends the base CourseSection to add the 'content' block */
export interface CourseSection extends BaseCourseSection {
  content: ContentBlock[];
}

/** Extends the base AssessmentData to add the 'questions' array */
export interface AssessmentData extends BaseAssessmentData {
  questions: QuizQuestion[];
}

/** Extends the base CourseData to use our local extended types */
export interface CourseData extends BaseCourseData {
  materials: CourseSection[];
  assessments: AssessmentData[];
}


const golangQuestions: QuizQuestion[] = [
  {
    title: "Go Introduction",
    question: "What is the command to run a Go file and see the result immediately?",
    options: ["go build", "go run", "go test", "go install"],
    answer: "go run",
    explanation: "`go run` compiles and runs the Go file in one step, suitable for development.",
  },
  {
    title: "Variables",
    question: "Which is the most common and concise way to declare AND initialize a variable inside a Go function?",
    options: ['var name string = "Budi"', 'name := "Budi"', 'name = "Budi"', 'string name = "Budi"'],
    answer: 'name := "Budi"',
    explanation: "The `:=` (Short Variable Declaration) operator is the idiomatic way in Go to declare and assign a variable simultaneously inside a function.",
  },
  {
    title: "Data Types",
    question: "What is the main difference between an Array and a Slice in Go?",
    options: ["Arrays are mutable, Slices are not", "Arrays are for numbers, Slices are for strings", "Arrays have a fixed-length, Slices have a dynamic length", "There is no difference"],
    answer: "Arrays have a fixed-length, Slices have a dynamic length",
    explanation: "Arrays in Go have their size determined at compile time, whereas a Slice is a dynamic, flexible wrapper around an Array.",
  },
  {
    title: "Looping",
    question: "What is the *only* keyword for looping that exists in Go?",
    options: ["while", "loop", "foreach", "for"],
    answer: "for",
    explanation: "Go only has one loop construct: `for`. It can be used for standard loops, 'while-loops', or 'infinite-loops'.",
  },
  {
    title: "Functions",
    question: "How does a Go function return TWO values (an integer and an error)?",
    options: ["func myFunc() (int, error)", "func myFunc(int, error)", "func myFunc() int, error", "Go cannot return two values"],
    answer: "func myFunc() (int, error)",
    explanation: "Go natively supports multiple return values, which are defined in parentheses after the function parameters.",
  },
  {
    title: "Structs",
    question: "How do you define a 'blueprint' for custom data (like a 'Class' in other languages) in Go?",
    options: ["Use 'class'", "Use 'interface'", "Use 'struct'", "Use 'map'"],
    answer: "Use 'struct'",
    explanation: "`struct` is a composite data type that groups data fields into one unit.",
  },
  {
    title: "Concurrency",
    question: "What keyword is used to run a function concurrently on a lightweight thread?",
    options: ["async", "thread", "go", "start"],
    answer: "go",
    explanation: "The `go` keyword (followed by a function call, e.g., `go myFunc()`) will run that function in a 'Goroutine'.",
  },
  {
    title: "Concurrency",
    question: "How do Goroutines communicate with each other safely?",
    options: ["Using 'Channels'", "Using 'Global Variables'", "Using 'Mutexes'", "Both A and C are correct"],
    answer: "Both A and C are correct",
    explanation: "The most idiomatic way is using 'Channels', but 'Mutexes' (from the sync package) are also used for locking shared data.",
  },
];

const finalExamQuestions: QuizQuestion[] = [
  ...golangQuestions,
  {
    title: "Pointers",
    question: "What symbol is used to get the memory address of a variable?",
    options: ["*", "&", "#", "$"],
    answer: "&",
    explanation: "The `&` (ampersand) operator is used to get the memory address (a pointer) of a variable.",
  },
  {
    title: "Interfaces",
    question: "How does a 'struct' in Go 'implement' an 'interface'?",
    options: ["With the 'implements' keyword", "By registering it with the interface", "Automatically, if the struct has all the methods required by the interface", "With the 'inherits' keyword"],
    answer: "Automatically, if the struct has all the methods required by the interface",
    explanation: "Go uses implicit interface implementation (duck typing). If a type has the matching methods, it automatically satisfies the interface.",
  },
];


const courseData: CourseData = {
  materials: [
    {
      id: "go-1-intro",
      title: "1. Introduction & Setup",
      content: [
        {
          type: "paragraph",
          text: "Go (or Golang) is a programming language created by Google. It's known for its simplicity, efficiency, and powerful support for concurrency (Goroutines and Channels).",
        },
        {
          type: "paragraph",
          text: "To start, install Go from the official site (go.dev). We'll use `fmt.Println` to print to the console.",
        },
        {
          type: "code",
          language: "go",
          code: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, Go!")\n}',
        },
        {
          type: "code",
          language: "bash",
          code: "go run main.go",
        },
      ],
      methods: ["Practice Coding", "Read `go.dev` Docs"],
      tips: ["Use `go run` for quick testing and `go build` to create an executable file.", "The `package main` and `func main()` are required for an executable program."],
    },
    {
      id: "go-2-variables",
      title: "2. Variables & Data Types",
      content: [
        {
          type: "paragraph",
          text: "Go is a statically typed language. You can use `var` for declaration, or `:=` for a short declaration inside functions.",
        },
        {
          type: "code",
          language: "go",
          code: "func main() {\n    // Standard declaration\n    var age int = 30\n\n    // Short declaration (most common)\n    name := \"Budi\"\n    isReady := true\n\n    fmt.Println(name, age, isReady)\n}",
        },
      ],
      methods: ["Practice Coding"],
      tips: ["Use `:=` (Short Variable Declaration) inside functions whenever possible.", "Use `var` for package-level variables or when you need to declare a variable without initializing it immediately."],
    },
    {
      id: "go-3-collections",
      title: "3. Arrays, Slices, & Maps",
      content: [
        { type: "paragraph", text: "Go has three main collection data structures:" },
        { type: "paragraph", text: "1. **Array**: Fixed-size. Rarely used directly." },
        { type: "paragraph", text: "2. **Slice**: Dynamic and much more common. It's a 'view' into an array." },

        { type: "paragraph", text: "3. **Map**: Key-Value pairs (like a Dictionary in Python)." },
        {
          type: "code",
          language: "go",
          code: "// Slice (dynamic)\nmySlice := []string{\"Apple\", \"Orange\"}\nmySlice = append(mySlice, \"Mango\")\n\n// Map (Key-Value)\nmyMap := make(map[string]int)\nmyMap[\"age\"] = 25",
        },
      ],
      methods: ["Practice Coding", "Diagramming (Slice vs Array)"],
      tips: ["Almost always, you will want to use a Slice, not an Array.", "Use the `make` keyword to create Slices and Maps.", "Use `append` to add items to a Slice."],
    },
    {
      id: "go-4-control-flow",
      title: "4. Control Flow (If & For)",
      content: [
        { type: "paragraph", text: "Go is very minimal. It only has `if/else` and `switch` for conditionals, and ONLY `for` for looping (no 'while')." },
        {
          type: "code",
          language: "go",
          code: "if age > 18 {\n    fmt.Println(\"Adult\")\n} else {\n    fmt.Println(\"Child\")\n}\n\n// Standard 'for' loop\nfor i := 0; i < 5; i++ {\n    fmt.Println(i)\n}\n\n// 'for' acting like a 'while' loop\nsum := 1\nfor sum < 100 {\n    sum += sum\n}",
        },
      ],
      methods: ["Practice Coding", "Code Challenges"],
      tips: ["Remember: `for` is the only loop type. You can use it like a `while` loop by just providing a condition.", "`if` statements in Go can include a short initialization statement before the condition."],
    },
    {
      id: "go-5-functions",
      title: "5. Functions",
      content: [
        { type: "paragraph", text: "Functions in Go can return more than one value. This is the common pattern for returning a value and an 'error' at the same time." },
        {
          type: "code",
          language: "go",
          code: "package main\n\nimport (\n    \"fmt\"\n    \"errors\"\n)\n\n// This function returns (int, error)\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"cannot divide by zero\")\n    }\n    return a / b, nil // 'nil' means no error\n}\n\nfunc main() {\n    if res, err := divide(10, 2); err == nil {\n        fmt.Println(\"Result:\", res)\n    }\n}",
        },
      ],
      methods: ["Practice Coding", "Refactoring"],
      tips: ["The `(value, error)` return pattern is the most important concept in Go error handling.", "Always check if `err != nil` after calling a function that can fail."],
    },
    {
      id: "go-6-structs",
      title: "6. Structs",
      content: [
        { type: "paragraph", text: "Go does not have 'Classes'. Instead, it uses 'Structs' to group data. Methods can be attached to structs." },
        {
          type: "code",
          language: "go",
          code: "type Person struct {\n    Name string\n    Age  int\n}\n\n// This is a 'Method' attached to 'Person'\nfunc (p Person) Greet() {\n    fmt.Println(\"Hello, my name is\", p.Name)\n}\n\nfunc main() {\n    p1 := Person{Name: \"Alex\", Age: 40}\n    p1.Greet()\n}",
        },
      ],
      methods: ["Practice Coding", "Real-world Analogy"],
      tips: ["A `struct` is Go's way of creating custom data types, similar to a `class` in Python or Java but without inheritance.", "Field names starting with a Capital Letter are 'public' (Exported)."],
    },
    {
      id: "go-7-pointers",
      title: "7. Pointers",
      content: [
        { type: "paragraph", text: "Pointers store the memory address of a variable. In Go, this is used to allow functions to modify the original value, or for efficiency." },

        { type: "paragraph", text: "`&` takes the address, `*` gets the value at that address (dereferencing)." },
        {
          type: "code",
          language: "go",
          code: "func addFive(num *int) {\n    *num = *num + 5 // Modify the original value\n}\n\nfunc main() {\n    x := 10\n    addFive(&x) // Send the memory address of x\n    fmt.Println(x) // Output: 15\n}",
        },
      ],
      methods: ["Practice Coding", "Diagramming (Memory Boxes)"],
      tips: ["Remember: `&` means 'address of', `*` means 'value at'.", "Use pointers when you want a function to change the variable you pass into it."],
    },
    {
      id: "go-8-interfaces",
      title: "8. Interfaces",
      content: [
        { type: "paragraph", text: "Interfaces in Go are collections of method signatures. A type (like a struct) implements an interface *implicitly* (automatically) if it has all the required methods." },
        {
          type: "code",
          language: "go",
          code: "// The Interface\ntype Shape interface {\n    Area() float64\n}\n\n// A Type\ntype Rectangle struct {\n    Width  float64\n    Height float64\n}\n\n// The Implementation (automatic)\nfunc (r Rectangle) Area() float64 {\n    return r.Width * r.Height\n}",
        },
      ],
      methods: ["Practice Coding", "Conceptual Drawing"],
      tips: ["This is called 'implicit implementation' or 'duck typing'. You *never* use an 'implements' keyword.", "The `error` type is the most famous interface in Go."],
    },
    {
      id: "go-9-goroutines",
      title: "9. Goroutines",
      content: [
        { type: "paragraph", text: "A Goroutine is a very lightweight 'thread' managed by the Go runtime. To run a function in a new goroutine, just use the `go` keyword." },

        {
          type: "code",
          language: "go",
          code: "import (\n    \"fmt\"\n    \"time\"\n)\n\nfunc sayHello() {\n    fmt.Println(\"Hello from Goroutine!\")\n}\n\nfunc main() {\n    go sayHello() // Run in the background\n    fmt.Println(\"Hello from Main!\")\n\n    time.Sleep(1 * time.Second) // Wait for the goroutine to finish\n}",
        },
      ],
      methods: ["Practice Coding", "Read Go Concurrency Patterns"],
      tips: ["Goroutines are extremely cheap to create.", "Be careful: if `main()` finishes, all other goroutines are killed instantly. This is why we added `time.Sleep`."],
    },
    {
      id: "go-10-channels",
      title: "10. Channels",
      content: [
        { type: "paragraph", text: "Channels are the pipes used for communication *between* Goroutines. This is the safe way to send and receive data." },

        {
          type: "code",
          language: "go",
          code: "func main() {\n    // Create a channel for strings\n    messages := make(chan string)\n\n    // Goroutine sends data to the channel\n    go func() {\n        messages <- \"ping\"\n    }()\n\n    // Main thread receives data from the channel\n    msg := <-messages\n    fmt.Println(msg) // Output: ping\n}",
        },
      ],
      methods: ["Practice Coding", "Diagramming (Pipes)"],
      tips: ["Think of channels as a conveyor belt. The arrow `<-` shows the direction of data.", "`messages <- data` (send), `data := <- messages` (receive).", "Channels block by default, which helps synchronize goroutines."],
    },
  ],

  assessments: [
    {
      id: "go-practice",
      title: "Practice Set",
      description: "Reinforce basic Go concepts, from syntax, structs, to concurrency.",
      questions: golangQuestions,
    },
    {
      id: "go-exam",
      title: "Final Exam",
      description: "Comprehensively test your Go knowledge, including pointers and interfaces.",
      questions: finalExamQuestions,
    },
  ],
};

export default courseData;
