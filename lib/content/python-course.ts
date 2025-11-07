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


const pythonQuestions: QuizQuestion[] = [
  {
    title: "Python Introduction",
    question: "Which Python library is fundamental and provides N-Dimensional Arrays for numerical computing?",
    options: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    answer: "NumPy",
    explanation: "NumPy is the foundation for high-speed numerical computing in Python, primarily through its ndarray object.",
  },
  {
    title: "Data Types",
    question: "What data type will result from the expression `5 / 2` in Python?",
    options: ["Integer (int)", "String (str)", "Float (float)", "Boolean (bool)"],
    answer: "Float (float)",
    explanation: "The single slash (/) division operator in Python always results in a Float (i.e., 2.5), even if the operands are Integers.",
  },
  {
    title: "Operators",
    question: "What is the result of the expression `2 ** 3`?",
    options: ["6", "8", "9", "5"],
    answer: "8",
    explanation: "The ** operator is the Exponent operator. 2 ** 3 means 2 to the power of 3, which is 8.",
  },
  {
    title: "Conditionals",
    question: "What keyword is used to test a second or alternative condition after a primary `if` condition in Python?",
    options: ["else if", "when", "elif", "case"],
    answer: "elif",
    explanation: "In Python, `elif` is short for 'else if' and is used to test additional conditions if the previous if condition was False.",
  },
  {
    title: "Looping",
    question: "Which statement will cause a loop to immediately stop its current iteration and proceed to the next iteration?",
    options: ["break", "pass", "continue", "return"],
    answer: "continue",
    explanation: "`continue` skips the rest of the code inside the loop block for the current iteration, but the loop will proceed to the next iteration.",
  },
  {
    title: "Data Structures",
    question: "Which collection data structure is mutable (changeable) and ensures all its elements are unique?",
    options: ["List", "Tuple", "Dictionary", "Set"],
    answer: "Set",
    explanation: "A Set is mutable (can be added to/removed from) and automatically removes duplicate elements (unique).",
  },
  {
    title: "Dictionary",
    question: "What is used to access a value in a Python Dictionary?",
    options: ["A numeric index (starting from 0)", "A Key", "The .get_value() method", "A Variable Name"],
    answer: "A Key",
    explanation: "Items in a Dictionary are accessed using their Key, not a numeric index like in a List.",
  },
  {
    title: "Functions",
    question: "The Python keyword used to return a value from a function to its caller is?",
    options: ["print", "def", "return", "exit"],
    answer: "return",
    explanation: "The `return` keyword is used to send a value back from a function.",
  },
  {
    title: "OOP",
    question: "What is the special method that is automatically executed when a new object is created (instantiated) from a Class?",
    options: ["def run(self):", "def start():", "def __init__(self):", "def main():"],
    answer: "def __init__(self):",
    explanation: "The `__init__(self)` method is the constructor in Python, which runs when a new object is created.",
  },
  {
    title: "NumPy",
    question: "The primary data object provided by the NumPy library for efficient computation is?",
    options: ["List", "Dictionary", "ndarray (N-Dimensional Array)", "DataFrame"],
    answer: "ndarray (N-Dimensional Array)",
    explanation: "NumPy provides the `ndarray` object for very fast and efficient numerical operations.",
  },
  {
    title: "Pandas",
    question: "The most commonly used 2-Dimensional Pandas data structure for storing tabular data (like an Excel table) is?",
    options: ["Series", "Tuple", "DataFrame", "Numpy Array"],
    answer: "DataFrame",
    explanation: "A DataFrame is Pandas' main 2D object used to represent rows and columns of data (tabular).",
  },
];

const finalExamQuestions: QuizQuestion[] = [
  ...pythonQuestions,
  {
    title: "Data Types",
    question: "Which of the following is a correct Boolean data type in Python?",
    options: ["'True'", "true", "True", "1"],
    answer: "True",
    explanation: "Boolean values must be capitalized: `True` or `False`.",
  },
  {
    title: "Operators",
    question: "What is the output of the expression `not (10 > 5 and 4 < 2)`?",
    options: ["True", "False", "Error", "1"],
    answer: "True",
    explanation: "The expression in parentheses `(True and False)` evaluates to `False`. The `not` operator inverts `False` to `True`.",
  },
  {
    title: "Functions",
    question: "What happens if a variable is defined inside a function and you try to access it outside the function?",
    options: ["Its value becomes Global", "The program will Error (NameError)", "Its value will be Null", "The value will be printed"],
    answer: "The program will Error (NameError)",
    explanation: "Variables defined inside a function are Local, and trying to access them outside their scope will result in a `NameError`.",
  },
  {
    title: "Data Structures",
    question: "Keys in a Python Dictionary must be:",
    options: ["Mutable (changeable)", "Unique and Immutable", "Ordered", "Duplicates"],
    answer: "Unique and Immutable",
    explanation: "Keys must be Unique for identification and must be Immutable (like a string or tuple) so their value doesn't change when used as a hash.",
  },
];


const courseData: CourseData = {
  materials: [
    {
      id: "py-1-intro",
      title: "1. Introduction & Setup",
      content: [
        {
          type: "paragraph",
          text: "Python is a high-level, interpreted, object-oriented programming language developed by Guido van Rossum. It's highly popular in Data Science, Web Development, and Automation due to its design, which emphasizes code readability and a clean syntax. Anaconda is the recommended Python distribution for Data Science.",
        },
        {
          type: "paragraph",
          text: "The basic Python command to display text on the screen is `print()`.",
        },
        {
          type: "code",
          language: "python",
          code: 'print("Hello, Nitedemy!")',
        },
        {
          type: "paragraph",
          text: "You can install libraries using the pip package manager.",
        },
        {
          type: "code",
          language: "bash",
          code: "pip install pandas\npip install numpy",
        },
      ],
      methods: ["Read Documentation", "Practice Coding"],
      tips: ["Install Python and VS Code first.", "Try the 'print()' command."],
    },
    {
      id: "py-2-data-types",
      title: "2. Data Types & Variables",
      content: [
        {
          type: "paragraph",
          text: "Variables are names used to refer to memory locations where values are stored. In Python, the data type is determined automatically when you assign a value. Variable naming rules are that they must start with a letter or underscore (_), and cannot be a Python keyword.",
        },
        {
          type: "paragraph",
          text: "The main primitive data types include: String (str) for text, Integer (int) for whole numbers, Float (float) for decimal numbers, and Boolean (bool) for truth values (True/False).",
        },
        {
          type: "code",
          language: "python",
          code: 'name = "Budi"      # str\nage = 25           # int\nheight = 175.5     # float\nis_active = True   # bool\n\nprint(type(height)) # Output: <class \'float\'>',
        },
      ],
      methods: ["Practice Coding", "Watch Tutorial"],
      tips: ["Try creating variables of each type.", "Remember Python is case-sensitive."],
    },
    {
      id: "py-3-operators",
      title: "3. Operators & Expressions",
      content: [
        { type: "paragraph", text: "Operators are special symbols to perform operations. An expression is a combination of operators and operands that results in a value." },
        { type: "paragraph", text: "Arithmetic Operators include: `+` (Addition), `-` (Subtraction), `*` (Multiplication), `/` (Float Division), `//` (Integer Division), `%` (Modulus/Remainder), and `**` (Exponent)." },
        { type: "paragraph", text: "Comparison (Relational) Operators like `==`, `!=`, `>`, `<`, `>=`, `<=` produce a Boolean value (True/False)." },
        { type: "paragraph", text: "Logical Operators (`and`, `or`, `not`) are used to combine or invert Boolean conditions." },
        {
          type: "code",
          language: "python",
          code: "result = 11 // 4        # Result: 2\nstatus = (5 > 3) and (10 == 10) # Result: True",
        },
      ],
      methods: ["Practice Coding", "Code Challenges"],
      tips: ["Memorize the difference between `/` (float) and `//` (integer) division.", "Pay attention to operator precedence (PEMDAS)."],
    },
    {
      id: "py-4-conditionals",
      title: "4. Conditionals (If-Else)",
      content: [
        { type: "paragraph", text: "Conditionals allow a program to execute a specific block of code only if a given condition is True. The structure must end with a colon (:) and the code block must be indented." },
        { type: "paragraph", text: "Common structures are Single If, If-Else (runs an alternative code), and If-Elif-Else (tests many conditions sequentially)." },
        {
          type: "code",
          language: "python",
          code: 'score = 85\n\nif score > 90:\n    print("Excellent")\nelif score > 80:\n    print("Good")\nelse:\n    print("Sufficient")',
        },
      ],
      methods: ["Practice Coding", "Write a Mini-Project"],
      tips: ["Indentation is critical in Python. Be consistent.", "Use `elif` for multiple exclusive conditions."],
    },
    {
      id: "py-5-looping",
      title: "5. Looping (For & While)",
      content: [
        { type: "paragraph", text: "Looping is used to repeat a block of code. `For` is used to iterate over items in a sequence (iterable), often using the `range()` function. `While` repeats code as long as a condition is True." },
        { type: "paragraph", text: "You can control loops using `break` (stops the loop entirely) and `continue` (skips the current iteration)." },
        {
          type: "code",
          language: "python",
          code: "# For Loop Example\nfor i in range(3):\n    print(i)\n\n# While Loop Example with break\nnum = 0\nwhile True:\n    if num == 2: break\n    print(num)\n    num += 1",
        },
      ],
      methods: ["Practice Coding", "Code Challenges"],
      tips: ["Be careful with `while True` loops; always ensure there is a `break` condition to avoid an infinite loop.", "Use `for` loops when you know the number of iterations; use `while` loops when the number of iterations is unknown."],
    },
    {
      id: "py-6-collections",
      title: "6. List, Tuple, Set",
      content: [
        { type: "paragraph", text: "These are collection data structures for storing multiple values:" },
        { type: "paragraph", text: "1. List []: Ordered, changeable (Mutable), allows duplicates. Accessed by numeric index." },
        { type: "paragraph", text: "2. Tuple (): Ordered, NOT changeable (Immutable), allows duplicates." },
        { type: "paragraph", text: "3. Set {}: Unordered, changeable (Mutable), does NOT allow duplicates (unique)." },
        {
          type: "code",
          language: "python",
          code: "my_list = [10, 20]\nmy_list.append(30)\n\nmy_tuple = (1, 2)\n\nmy_set = {1, 2, 2}\nprint(my_set) # Output: {1, 2}",
        },
      ],
      methods: ["Practice Coding", "Venn Diagram (for Sets)"],
      tips: ["Remember: List [], Tuple (), Set {}.", "Use a Tuple for data you know should never change (e.g., coordinates).", "Use a Set to quickly find unique items or remove duplicates."],
    },
    {
      id: "py-7-dictionary",
      title: "7. Dictionary",
      content: [
        { type: "paragraph", text: "A Dictionary is a data structure that stores data in Key-Value pairs. Dictionaries are unordered, changeable (Mutable), and Keys must be unique and Immutable." },
        { type: "paragraph", text: "Values are accessed using the Key inside square brackets `[]`. Common methods include `.keys()`, `.values()`, and `.items()`." },
        {
          type: "code",
          language: "python",
          code: 'profile = {"name": "Rudi", "age": 30}\nprint(profile["age"]) # Access value\nprofile["age"] = 31  # Change value',
        },
      ],
      methods: ["Practice Coding", "Mind Map"],
      tips: ["Think of a Dictionary as a real-world dictionary. The 'Key' is the word, the 'Value' is the definition.", "Accessing a non-existent key will cause an error. Use `.get('key')` to avoid errors."],
    },
    {
      id: "py-8-functions",
      title: "8. Functions",
      content: [
        { type: "paragraph", text: "A function is an organized block of code that performs a specific task, improving modularity and reusability. Functions are defined using the `def` keyword." },
        { type: "paragraph", text: "Functions can accept parameters (inputs) and return values using the `return` keyword. Variables inside functions are Local." },
        {
          type: "code",
          language: "python",
          code: "def add(a, b):\n    return a + b\n\nresult = add(5, 3) # result = 8",
        },
      ],
      methods: ["Practice Coding", "Refactoring"],
      tips: ["Functions should do one thing well (Single Responsibility Principle).", "Use clear, descriptive names for your functions."],
    },
    {
      id: "py-9-oop",
      title: "9. Basic OOP",
      content: [
        { type: "paragraph", text: "OOP focuses on Objects, which are instances of a Class (Blueprint). A Class contains data (Attributes) and code (Methods). The special `__init__(self)` method is used for object initialization." },
        { type: "paragraph", text: "The main pillars of OOP include Encapsulation, Abstraction, Inheritance, and Polymorphism." },
        {
          type: "code",
          language: "python",
          code: 'class Car:\n    def __init__(self, color):\n        self.color = color\n\n    def get_color(self):\n        return self.color\n\nmy_car = Car("Red")\nprint(my_car.get_color()) # Output: Red',
        },
      ],
      methods: ["Practice Coding", "Conceptual Drawing"],
      tips: ["Think of a 'Class' as a blueprint for a house, and the 'Object' as the actual house you build from it.", "The `self` parameter refers to the object instance itself."],
    },
    {
      id: "py-10-numpy",
      title: "10. NumPy Library",
      content: [
        { type: "paragraph", text: "NumPy (Numerical Python) is the fundamental library that provides the N-dimensional Array (`ndarray`) object for numerical computing. NumPy arrays are faster than Python Lists due to Vectorization and homogeneity (uniform data type)." },
        { type: "paragraph", text: "Mathematical operations in NumPy are performed element-wise (vectorization)." },
        {
          type: "code",
          language: "python",
          code: "import numpy as np\n\na = np.array([10, 20, 30])\nresult = a * 2 # Result: [20 40 60]\n\nprint(a.shape) # Dimensions",
        },
      ],
      methods: ["Practice Coding", "Read Documentation"],
      tips: ["Always `import numpy as np`.", "Vectorization (operating on whole arrays) is much faster than `for` loops in NumPy."],
    },
    {
      id: "py-11-pandas",
      title: "11. Pandas Library",
      content: [
        { type: "paragraph", text: "Pandas is the most important library for data analysis and manipulation of structured data. Its key data structures are the Series (1D/column) and DataFrame (2D/table). Pandas is used for reading data (e.g., `pd.read_csv()`), filtering, and grouping." },
        { type: "paragraph", text: "Important functions for Data Cleaning include `df.info()` (view data summary) and `df.fillna()` (fill missing values)." },
        {
          type: "code",
          language: "python",
          code: "import pandas as pd\n\ndata = {'Age': [25, 30, 22]}\ndf = pd.DataFrame(data)\n\nage_filter = df[df['Age'] > 25]",
        },
      ],
      methods: ["Practice Coding", "Mini-Project (Analyze a CSV)"],
      tips: ["Always `import pandas as pd`.", "Use `df.head()` to quickly check the first 5 rows of your data.", "Boolean indexing (like `df[df['Age'] > 25]`) is a core concept to master."],
    },
  ],

  assessments: [
    {
      id: "py-latihan",
      title: "Practice Set",
      description: "Reinforce basic Python programming and Data Science library concepts with interactive questions.",
      questions: pythonQuestions,
    },
    {
      id: "py-ujian",
      title: "Final Exam",
      description: "Test your Python knowledge comprehensively. Time is limited!",
      questions: finalExamQuestions,
    },
  ],
};

export default courseData;
