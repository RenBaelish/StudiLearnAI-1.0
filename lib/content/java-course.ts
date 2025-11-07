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


const javaQuestions: QuizQuestion[] = [
  {
    title: "Java Introduction",
    question: "What does JVM stand for, which allows Java to run on any operating system?",
    options: ["Java Virtual Machine", "Java Very-fast Machine", "Java Verified Module", "Java Visual Machine"],
    answer: "Java Virtual Machine",
    explanation: "The JVM (Java Virtual Machine) is the core of Java's 'Write Once, Run Anywhere' (WORA) principle.",
  },
  {
    title: "Data Types",
    question: "What is the main difference between `int` and `Integer` in Java?",
    options: ["No difference", "`int` is faster", "`int` is a primitive type, `Integer` is a (Wrapper) Class", "`Integer` is only for large numbers"],
    answer: "`int` is a primitive type, `Integer` is a (Wrapper) Class",
    explanation: "Primitive types (lowercase) are stored directly, while Wrapper Classes (uppercase) are objects that have methods.",
  },
  {
    title: "Variables",
    question: "What keyword is used to declare a variable whose value CANNOT be changed (a constant)?",
    options: ["static", "const", "final", "locked"],
    answer: "final",
    explanation: "The `final` keyword makes a variable 'read-only' after it has been initialized.",
  },
  {
    title: "OOP",
    question: "What keyword is used to inherit properties from one Class to another?",
    options: ["inherits", "super", "extends", "implements"],
    answer: "extends",
    explanation: "`extends` is used for inheritance, while `implements` is used for interfaces.",
  },
  {
    title: "OOP",
    question: "The special method in a Class that has the SAME name as the Class and is executed when an object is created is called?",
    options: ["Method", "Constructor", "Initializer", "Polymorphism"],
    answer: "Constructor",
    explanation: "A Constructor (e.g., `public Car() { ... }`) is the method called when you do `new Car()`.",
  },
  {
    title: "Access Modifier",
    question: "Which access modifier makes a property or method accessible ONLY FROM WITHIN the class itself?",
    options: ["public", "protected", "private", "default"],
    answer: "private",
    explanation: "`private` is the strictest access level, used for encapsulation.",
  },
  {
    title: "Collections",
    question: "Which collection data structure is most efficient for storing unique data (without duplicates)?",
    options: ["ArrayList", "LinkedList", "HashSet", "HashMap"],
    answer: "HashSet",
    explanation: "`Set` (and its implementation, `HashSet`) automatically ensures that all elements within it are unique.",
  },
  {
    title: "Exception Handling",
    question: "What code block is ALWAYS executed after a `try` block (whether an error occurred or not)?",
    options: ["catch", "finally", "done", "always"],
    answer: "finally",
    explanation: "The `finally` block is used to release resources (like closing a file) regardless of whether an error occurred.",
  },
];

const finalExamQuestions: QuizQuestion[] = [
  ...javaQuestions,
  {
    title: "OOP",
    question: "What is meant by 'Polymorphism'?",
    options: ["The ability of one object to take many forms/properties", "The process of hiding data (encapsulation)", "The process of inheriting properties (inheritance)", "A type of error"],
    answer: "The ability of one object to take many forms/properties",
    explanation: "Polymorphism (e.g., method overriding) allows an object of a child class to be treated as an object of its parent class, but with its own specific behavior.",
  },
  {
    title: "Static",
    question: "What is the meaning of the `static` keyword on a method or variable?",
    options: ["The value is constant", "The method is fast", "The method/variable belongs to the Class, not to an object (instance)", "It can only be accessed by 'admin'"],
    answer: "The method/variable belongs to the Class, not to an object (instance)",
    explanation: "You can call a static method (e.g., `Math.random()`) without having to first create a `new Math()` object.",
  },
];


const courseData: CourseData = {
  materials: [
    {
      id: "java-1-intro",
      title: "1. Introduction & JVM",
      content: [
        {
          type: "paragraph",
          text: "Java is a statically typed and object-oriented programming language that is extremely popular. Its main strength is 'Write Once, Run Anywhere' (WORA) thanks to the Java Virtual Machine (JVM).",
        },
        {
          type: "paragraph",
          text: "The JVM acts as an abstraction layer between your Java code and the operating system, allowing the same `.class` file to run on Windows, Mac, and Linux.",
        },

        {
          type: "code",
          language: "java",
          code: "// 'main' is the entry point for all Java programs.\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
        },
      ],
      methods: ["Read Documentation", "Practice Coding", "Diagramming"],
      tips: ["Install the Java Development Kit (JDK) and an IDE like IntelliJ IDEA or VS Code.", "The filename (e.g., Main.java) *must* match the public class name (public class Main)."],
    },
    {
      id: "java-2-types",
      title: "2. Primitive vs. Object Data Types",
      content: [
        {
          type: "paragraph",
          text: "Java has two categories of data types: Primitive and Object (Reference).",
        },
        {
          type: "paragraph",
          text: "1. Primitives: Stored directly in memory (stack). Examples: `int` (whole number), `double` (decimal), `char` (character), `boolean` (true/false).",
        },
        {
          type: "paragraph",
          text: "2. Objects: Stored in the 'heap' and referenced by a pointer. Examples: `String`, `ArrayList`, or any class you create.",
        },
        {
          type: "code",
          language: "java",
          code: "// Primitive Types\nint age = 25;\ndouble pi = 3.14;\nboolean isJavaFun = true;\n\n// Object (Reference) Types\nString greeting = \"Hello World\";\n// 'Integer' is the Wrapper Class for 'int'\nInteger totalScore = 100;",
        },
      ],
      methods: ["Practice Coding", "T-Chart Comparison"],
      tips: ["Primitives (e.g., `int`) are lowercase. Object types (e.g., `Integer`, `String`) start with a capital letter.", "Primitives are faster but Objects (Wrappers) have useful methods (e.g., `Integer.parseInt()`)."],
    },
    {
      id: "java-3-control",
      title: "3. Control Flow",
      content: [
        {
          type: "paragraph",
          text: "Java's control structures are similar to C-based languages. You use `if-else` for conditionals, and `for`, `while`, and `do-while` for looping.",
        },
        {
          type: "code",
          language: "java",
          code: "int score = 85;\n\nif (score > 90) {\n    System.out.println(\"A\");\n} else if (score > 80) {\n    System.out.println(\"B\");\n} else {\n    System.out.println(\"C\");\n}\n\n// Standard 'for' loop\nfor (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}\n\n// 'while' loop\nint count = 0;\nwhile (count < 2) {\n    System.out.println(\"Counting...\");\n    count++;\n}",
        },
      ],
      methods: ["Practice Coding", "Flowcharts"],
      tips: ["In Java, the condition for `if`, `while`, and `for` *must* be a boolean (true/false) value.", "Don't forget the `break` statement in a `switch` case!"],
    },
    {
      id: "java-4-oop-intro",
      title: "4. OOP: Classes & Objects",
      content: [
        {
          type: "paragraph",
          text: "Java is an OOP-centric language. A **Class** is the 'blueprint'. An **Object** is the 'instance' or the actual product built from that blueprint.",
        },
        {
          type: "paragraph",
          text: "A Class consists of **fields** (variables/data) and **methods** (functions/behavior).",
        },
        {
          type: "code",
          language: "java",
          code: "// 1. Defining the Class (Blueprint)\npublic class Car {\n    // Fields (Data)\n    String color;\n\n    // Constructor (Special method when object is created)\n    public Car(String color) {\n        this.color = color;\n    }\n\n    // Method (Behavior)\n    public void startEngine() {\n        System.out.println(\"Engine started!\");\n    }\n}\n\n// 2. Creating an Object (Instance)\nCar myCar = new Car(\"Red\");\nmyCar.startEngine(); // Calling the method",
        },
      ],
      methods: ["Practice Coding", "Real-world Analogy"],
      tips: ["Think of a `Class` as a cookie cutter, and `Objects` as the cookies you make with it.", "The `this` keyword refers to the current object instance."],
    },
    {
      id: "java-5-oop-concepts",
      title: "5. OOP: Encapsulation & Inheritance",
      content: [
        {
          type: "paragraph",
          text: "**Encapsulation** is the practice of hiding data (fields) using `private` and only exposing them through 'getter' and 'setter' methods.",
        },

        {
          type: "paragraph",
          text: "**Inheritance** allows one class (child) to inherit fields and methods from another class (parent) using the `extends` keyword.",
        },

        {
          type: "code",
          language: "java",
          code: "// Parent Class\nclass Vehicle {\n    protected String brand = \"Tesla\"; // protected can be accessed by child\n}\n\n// Child Class (inherits from Vehicle)\nclass ElectricCar extends Vehicle {\n    private int batteryLevel = 100;\n\n    // Getter for 'private' data\n    public int getBatteryLevel() {\n        return this.batteryLevel;\n    }\n}\n\nElectricCar modelS = new ElectricCar();\nSystem.out.println(modelS.brand); // \"Tesla\" (from parent)\nSystem.out.println(modelS.getBatteryLevel()); // 100 (from child)",
        },
      ],
      methods: ["Practice Coding", "Diagramming (UML)"],
      tips: ["Use `private` for all your fields by default (Encapsulation).", "Inheritance creates an 'is-a' relationship (e.g., an `ElectricCar` 'is-a' `Vehicle`)."],
    },
    {
      id: "java-6-collections",
      title: "6. Java Collections Framework",
      content: [
        {
          type: "paragraph",
          text: "Java provides a powerful framework for managing collections of data. The three most important interfaces are:",
        },
        {
          type: "paragraph",
          text: "1. **List**: An ordered collection, allows duplicates. (Common implementation: `ArrayList`).",
        },
        {
          type: "paragraph",
          text: "2. **Set**: An unordered collection, does NOT allow duplicates. (Common implementation: `HashSet`).",
        },
        {
          type: "paragraph",
          text: "3. **Map**: A collection of Key-Value pairs. (Common implementation: `HashMap`).",
        },

        {
          type: "code",
          language: "java",
          code: "import java.util.List;\nimport java.util.ArrayList;\nimport java.util.Map;\nimport java.util.HashMap;\n\n// List\nList<String> names = new ArrayList<>();\nnames.add(\"Alice\");\nnames.add(\"Bob\");\n\n// Map\nMap<String, Integer> scores = new HashMap<>();\nscores.put(\"Alice\", 90);\nscores.put(\"Bob\", 85);",
        },
      ],
      methods: ["Practice Coding", "Read API Documentation"],
      tips: ["Use `List` when you need order and duplicates (like a shopping list).", "Use `Set` when you only care about unique items (like a list of unique visitors).", "Use `Map` when you need to look up a value by a key (like a dictionary)."],
    },
    {
      id: "java-7-exceptions",
      title: "7. Exception Handling",
      content: [
        {
          type: "paragraph",
          text: "When an error occurs (e.g., trying to read a file that doesn't exist), Java will 'throw' an Exception. We handle this using a `try-catch-finally` block.",
        },
        {
          type: "code",
          language: "java",
          code: "try {\n    // Code that might fail\n    int result = 10 / 0; // This will throw an ArithmeticException\n} catch (ArithmeticException e) {\n    // Handle the error here\n    System.out.println(\"Error: Cannot divide by zero!\");\n} finally {\n    // This code ALWAYS runs\n    System.out.println(\"Process finished.\");\n}",
        },
      ],
      methods: ["Practice Coding", "Defensive Coding"],
      tips: ["Use `try-catch` for code you *know* might fail (like user input or file operations).", "The `finally` block is perfect for cleanup code (like `file.close()`) that must run no matter what."],
    },
  ],

  assessments: [
    {
      id: "java-practice",
      title: "Practice Set",
      description: "Reinforce basic Java concepts, from syntax, OOP, to Collections.",
      questions: javaQuestions,
    },
    {
      id: "java-exam",
      title: "Final Exam",
      description: "Comprehensively test your Java knowledge, including OOP concepts and Exception handling.",
      questions: finalExamQuestions,
    },
  ],
};

export default courseData;
