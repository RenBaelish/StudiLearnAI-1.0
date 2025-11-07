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


const cppQuestions: QuizQuestion[] = [
  {
    title: "C++ Introduction",
    question: "Which stream object is used to print output to the console in C++?",
    options: ["System.out.println", "cout", "print()", "printf()"],
    answer: "cout",
    explanation: "`std::cout` (part of iostream) is the standard object for 'character output' in C++.",
  },
  {
    title: "Variables & Data Types",
    question: "Which is the correct way to declare a constant (fixed value) in modern C++?",
    options: ["final int x = 10;", "let x = 10;", "const int x = 10;", "#define x 10"],
    answer: "const int x = 10;",
    explanation: "The `const` keyword is used to declare a variable whose value cannot be changed after initialization.",
  },
  {
    title: "Pointers",
    question: "Which operator is used to get the memory address of a variable?",
    options: ["*", "&", "->", "."],
    answer: "&",
    explanation: "The `&` (Address-of) operator returns the memory address of a variable.",
  },
  {
    title: "Pointers",
    question: "Which operator is used to access the value at a memory address (dereferencing a pointer)?",
    options: ["*", "&", "->", "."],
    answer: "*",
    explanation: "The `*` (Dereference) operator is used on a pointer to get the value pointed to by that memory address.",
  },
  {
    title: "OOP",
    question: "In C++, how does a Class (e.g., 'Sedan') inherit from another Class (e.g., 'Car')?",
    options: ["class Sedan extends Car", "class Sedan : public Car", "class Sedan implements Car", "class Sedan inherits Car"],
    answer: "class Sedan : public Car",
    explanation: "C++ uses a colon `:` followed by an access specifier (like `public`) for inheritance.",
  },
  {
    title: "OOP",
    question: "The `private` access modifier means...",
    options: ["Can only be accessed by the class itself", "Can be accessed by the class and its descendants", "Can be accessed from anywhere", "Can only be accessed by 'admin'"],
    answer: "Can only be accessed by the class itself",
    explanation: "`private` is the strongest level of encapsulation, where properties/methods can only be accessed from within the class itself.",
  },
  {
    title: "STL",
    question: "Which data structure in the C++ Standard Template Library (STL) functions as a dynamic array (like ArrayList in Java)?",
    options: ["std::map", "std::list", "std::array", "std::vector"],
    answer: "std::vector",
    explanation: "`std::vector` is the most commonly used dynamic array in C++ for storing a sequential collection of elements.",
  },
];

const finalExamQuestions: QuizQuestion[] = [
  ...cppQuestions,
  {
    title: "Memory Management",
    question: "What keyword is used to dynamically allocate memory on the 'heap'?",
    options: ["malloc", "new", "create", "alloc"],
    answer: "new",
    explanation: "In modern C++, `new` is used for memory allocation (e.g., `int* p = new int;`), and it must be paired with `delete`.",
  },
  {
    title: "OOP",
    question: "What is a 'Constructor'?",
    options: ["A method to destroy an object", "A method with the same name as the class, executed when an object is created", "A global variable", "A pointer to the class"],
    answer: "A method with the same name as the class, executed when an object is created",
    explanation: "A Constructor is a special method used to initialize an object when it is first created.",
  },
];


const courseData: CourseData = {
  materials: [
    {
      id: "cpp-1-intro",
      title: "1. Introduction & Compilation",
      content: [
        {
          type: "paragraph",
          text: "C++ is a very powerful, statically typed, object-oriented programming language. Unlike Python or Java, C++ is compiled directly into machine code, making it extremely fast.",
        },
        {
          type: "paragraph",
          text: "You need a compiler like G++ (on Linux) or MinGW (on Windows). The standard 'Hello World' code uses the `iostream` library.",
        },
        {
          type: "code",
          language: "cpp",
          code: "#include <iostream>\n\nint main() {\n    // std::cout is the object for printing to the console\n    std::cout << \"Hello, C++!\" << std::endl;\n    return 0;\n}",
        },
        {
          type: "code",
          language: "bash",
          code: "# Compile the code\ng++ main.cpp -o program\n\n# Run the program\n./program",
        },
      ],
      methods: ["Practice Coding", "Read Compiler Docs"],
      tips: ["You must compile your code before you can run it.", "Pay attention to the difference between compiling (`g++`) and running (`./program`).", "`std::endl` not only adds a new line but also flushes the output buffer."],
    },
    {
      id: "cpp-2-types",
      title: "2. Variables & Data Types",
      content: [
        {
          type: "paragraph",
          text: "Variable declarations in C++ MUST include their data type. Common primitive types are `int`, `double` (for decimals), `char` (character), and `bool` (true/false).",
        },
        {
          type: "paragraph",
          text: "Use `const` to make a variable a constant (it cannot be changed).",
        },
        {
          type: "code",
          language: "cpp",
          code: "#include <string>\n\nint main() {\n    int age = 25;\n    double price = 10.99;\n    bool isComplete = true;\n    std::string name = \"Budi\"; // String is part of the standard library\n\n    const double PI = 3.14159;\n    // PI = 3; // This will cause an error (because of const)\n}",
        },
      ],
      methods: ["Practice Coding"],
      tips: ["Always initialize your variables when you declare them to avoid undefined behavior.", "Use `const` whenever a value should not change.", "`std::string` is highly preferred over old C-style char arrays."],
    },
    {
      id: "cpp-3-control",
      title: "3. Control Flow (If, For, While)",
      content: [
        {
          type: "paragraph",
          text: "Control flow syntax in C++ is identical to Java or C. It uses `if-else` and `switch` for conditionals, and `for` and `while` for loops.",
        },
        {
          type: "code",
          language: "cpp",
          code: "int num = 10;\n\nif (num > 5) {\n    std::cout << \"Greater than 5\";\n} else {\n    std::cout << \"5 or smaller\";\n}\n\n// Standard 'for' loop\nfor (int i = 0; i < 3; i++) {\n    std::cout << i << std::endl;\n}",
        },
      ],
      methods: ["Practice Coding", "Flowcharts"],
      tips: ["The syntax is almost identical to Java or C#.", "Remember to use curly braces `{}` even for single-line `if` or `for` blocks to avoid common bugs."],
    },
    {
      id: "cpp-4-functions",
      title: "4. Functions",
      content: [
        {
          type: "paragraph",
          text: "Functions in C++ must be defined with a return type. If a function returns nothing, use `void`.",
        },
        {
          type: "paragraph",
          text: "In C++, there is often a separation between Declaration (in a `.h` file) and Definition (in a `.cpp` file), though for simple programs they can be in one file.",
        },
        {
          type: "code",
          language: "cpp",
          code: "// Function declaration & definition\nint add(int a, int b) {\n    return a + b;\n}\n\nvoid greet(std::string name) {\n    std::cout << \"Hello, \" << name;\n}\n\nint main() {\n    int result = add(5, 3);\n    greet(\"Alex\");\n}",
        },
      ],
      methods: ["Practice Coding", "Read about Header files (.h)"],
      tips: ["Good C++ practice is to declare functions in a `.h` (header) file and define their logic in a `.cpp` file.", "Use `void` as the return type for functions that do not return a value."],
    },
    {
      id: "cpp-5-pointers",
      title: "5. Pointers & References",
      content: [
        {
          type: "paragraph",
          text: "This is the most important concept in C++. A **Pointer** is a variable that stores the memory address of another variable.",
        },

        {
          type: "paragraph",
          text: "1. `&` (Address-of): Gets the memory address. `int x = 10; int* ptr = &x;`",
        },
        {
          type: "paragraph",
          text: "2. `*` (Dereference): Gets the value *at* that address. `std::cout << *ptr; // Will print 10`",
        },
        {
          type: "paragraph",
          text: "Pointers are crucial for manual memory management (`new` and `delete`) and for 'pass-by-reference'.",
        },
        {
          type: "code",
          language: "cpp",
          code: "// This function changes the original 'value'\nvoid addTen(int* numPtr) {\n    *numPtr = *numPtr + 10;\n}\n\nint main() {\n    int myValue = 20;\n    addTen(&myValue); // Send its address\n    std::cout << myValue; // Output: 30\n}",
        },
      ],
      methods: ["Practice Coding", "Diagramming (Memory Boxes)"],
      tips: ["This is the most critical and difficult part of C++.", "Remember: `&` = 'address of', `*` = 'value at'.", "A `nullptr` is a pointer that points to nothing, which is safer than an uninitialized pointer."],
    },
    {
      id: "cpp-6-oop",
      title: "6. OOP: Classes & Objects",
      content: [
        {
          type: "paragraph",
          text: "C++ is an OOP language. You use the `class` keyword to create a 'blueprint'. By default, all properties in a class are `private`.",
        },
        {
          type: "paragraph",
          text: "`public:`: Can be accessed from outside. `private:`: Can only be accessed from within the class.",
        },

        {
          type: "code",
          language: "cpp",
          code: "class Dog {\nprivate:\n    int age;\n\npublic:\n    // Constructor\n    Dog(int startAge) {\n        age = startAge;\n    }\n\n    // Method\n    void bark() {\n        std::cout << \"Woof!\";\n    }\n};\n\nint main() {\n    Dog myDog(5); // Create an object\n    myDog.bark();\n    // myDog.age = 10; // Error! 'age' is private\n}",
        },
      ],
      methods: ["Practice Coding", "Real-world Analogy", "UML Diagrams"],
      tips: ["By default, class members are `private`. You must explicitly add the `public:` label.", "A `struct` is the same as a `class`, but its members are `public` by default."],
    },
    {
      id: "cpp-7-stl",
      title: "7. STL (Standard Template Library)",
      content: [
        {
          type: "paragraph",
          text: "Don't create your own data structures. C++ provides the STL, a rich collection of templates.",
        },
        {
          type: "paragraph",
          text: "1. `std::vector`: Dynamic array (most common).",
        },

        {
          type: "paragraph",
          text: "2. `std::map`: Key-value store (like a Dictionary).",
        },
        {
          type: "paragraph",
          text: "3. `std::string`: Text (you've already used it).",
        },
        {
          type: "code",
          language: "cpp",
          code: "#include <vector>\n#include <map>\n#include <string>\n\nint main() {\n    // Vector (Dynamic array)\n    std::vector<int> numbers;\n    numbers.push_back(10);\n    numbers.push_back(20);\n\n    // Map (Key-Value)\n    std::map<std::string, int> scores;\n    scores[\"Alice\"] = 100;\n}",
        },
      ],
      methods: ["Practice Coding", "Read `cppreference.com`"],
      tips: ["Always use STL containers (like `std::vector`, `std::map`) instead of raw arrays.", "`std::vector` is your new best friend. Use it for almost any collection.", "`push_back()` is the standard way to add elements to a vector."],
    },
  ],

  assessments: [
    {
      id: "cpp-practice",
      title: "Practice Set",
      description: "Reinforce basic C++ concepts, from syntax, pointers, to OOP.",
      questions: cppQuestions,
    },
    {
      id: "cpp-exam",
      title: "Final Exam",
      description: "Test your C++ knowledge, including memory management and the STL.",
      questions: finalExamQuestions,
    },
  ],
};

export default courseData;
