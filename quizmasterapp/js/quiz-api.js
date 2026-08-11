// Complete Quiz API Module with Extensive Question Bank
class QuizAPI {
    // Get all available quizzes
    static async getQuizzes() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    {
                        id: 1,
                        title: 'JavaScript Fundamentals',
                        description: 'Master JavaScript basics to advanced concepts',
                        icon: 'js',
                        questions: 20,
                        timeLimit: 30,
                        difficulty: 'Intermediate',
                        category: 'Programming'
                    },
                    {
                        id: 2,
                        title: 'Python Programming',
                        description: 'Test your Python knowledge from basics to OOP',
                        icon: 'python',
                        questions: 25,
                        timeLimit: 35,
                        difficulty: 'Intermediate',
                        category: 'Programming'
                    },
                    {
                        id: 3,
                        title: 'Web Development',
                        description: 'HTML5, CSS3, and modern frameworks',
                        icon: 'code',
                        questions: 20,
                        timeLimit: 30,
                        difficulty: 'Beginner',
                        category: 'Web Dev'
                    },
                    {
                        id: 4,
                        title: 'Database Design',
                        description: 'SQL, normalization, and database management',
                        icon: 'database',
                        questions: 18,
                        timeLimit: 25,
                        difficulty: 'Advanced',
                        category: 'Database'
                    },
                    {
                        id: 5,
                        title: 'React.js Mastery',
                        description: 'Hooks, components, and state management',
                        icon: 'react',
                        questions: 22,
                        timeLimit: 30,
                        difficulty: 'Advanced',
                        category: 'Frontend'
                    },
                    {
                        id: 6,
                        title: 'General Knowledge',
                        description: 'World facts, history, and current events',
                        icon: 'globe',
                        questions: 30,
                        timeLimit: 20,
                        difficulty: 'Beginner',
                        category: 'General'
                    },
                    {
                        id: 7,
                        title: 'Data Structures & Algorithms',
                        description: 'Essential concepts for coding interviews',
                        icon: 'code-branch',
                        questions: 25,
                        timeLimit: 45,
                        difficulty: 'Expert',
                        category: 'Computer Science'
                    },
                    {
                        id: 8,
                        title: 'Cloud Computing',
                        description: 'AWS, Azure, and cloud concepts',
                        icon: 'cloud',
                        questions: 20,
                        timeLimit: 30,
                        difficulty: 'Advanced',
                        category: 'Cloud'
                    }
                ]);
            }, 500);
        });
    }
    
    // Get complete quiz by ID with all questions and answers
    static async getQuizById(quizId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const quizzes = {
                    1: this.getJavaScriptQuiz(),
                    2: this.getPythonQuiz(),
                    3: this.getWebDevQuiz(),
                    4: this.getDatabaseQuiz(),
                    5: this.getReactQuiz(),
                    6: this.getGeneralKnowledgeQuiz(),
                    7: this.getDSAQuiz(),
                    8: this.getCloudComputingQuiz()
                };
                resolve(quizzes[quizId] || null);
            }, 300);
        });
    }
    
    // JavaScript Quiz (20 questions)
    static getJavaScriptQuiz() {
        return {
            id: 1,
            title: 'JavaScript Fundamentals',
            timeLimit: 30,
            questions: [
                {
                    id: 1,
                    text: 'What is JavaScript?',
                    options: ['A styling language', 'A programming language', 'A database', 'A framework'],
                    correctAnswer: 1,
                    explanation: 'JavaScript is a high-level, interpreted programming language.'
                },
                {
                    id: 2,
                    text: 'Which symbol is used for single-line comments in JavaScript?',
                    options: ['!-- --', '//', '/* */', '#'],
                    correctAnswer: 1,
                    explanation: '// is used for single-line comments in JavaScript.'
                },
                {
                    id: 3,
                    text: 'How do you declare a variable in JavaScript?',
                    options: ['var', 'let', 'const', 'All of the above'],
                    correctAnswer: 3,
                    explanation: 'JavaScript has three ways to declare variables: var, let, and const.'
                },
                {
                    id: 4,
                    text: 'What does DOM stand for?',
                    options: ['Document Object Model', 'Data Object Model', 'Document Oriented Model', 'Digital Object Model'],
                    correctAnswer: 0,
                    explanation: 'DOM represents the structure of HTML documents.'
                },
                {
                    id: 5,
                    text: 'Which company developed JavaScript?',
                    options: ['Microsoft', 'Mozilla', 'Netscape', 'Google'],
                    correctAnswer: 2,
                    explanation: 'JavaScript was created by Brendan Eich at Netscape in 1995.'
                },
                {
                    id: 6,
                    text: 'What is the correct way to write an array in JavaScript?',
                    options: ['var colors = "red", "green", "blue"', 'var colors = (1:"red", 2:"green", 3:"blue")', 'var colors = ["red", "green", "blue"]', 'var colors = {red, green, blue}'],
                    correctAnswer: 2,
                    explanation: 'Arrays in JavaScript use square brackets [].'
                },
                {
                    id: 7,
                    text: 'What does "typeof" operator do?',
                    options: ['Returns the type of a variable', 'Converts variable type', 'Compares types', 'Creates a new type'],
                    correctAnswer: 0,
                    explanation: 'typeof returns the data type of a JavaScript variable.'
                },
                {
                    id: 8,
                    text: 'Which method adds an element to the end of an array?',
                    options: ['push()', 'pop()', 'shift()', 'unshift()'],
                    correctAnswer: 0,
                    explanation: 'push() adds one or more elements to the end of an array.'
                },
                {
                    id: 9,
                    text: 'What is closure in JavaScript?',
                    options: ['A function with no name', 'A function that has access to outer scope', 'A built-in object', 'An error handler'],
                    correctAnswer: 1,
                    explanation: 'Closures allow functions to access variables from outer scopes.'
                },
                {
                    id: 10,
                    text: 'What does "===" operator do?',
                    options: ['Assigns value', 'Compares values only', 'Compares values and types', 'Checks existence'],
                    correctAnswer: 2,
                    explanation: '=== checks both value and type equality without type coercion.'
                },
                {
                    id: 11,
                    text: 'What is the output of: console.log(typeof null)?',
                    options: ['null', 'undefined', 'object', 'number'],
                    correctAnswer: 2,
                    explanation: 'typeof null returns "object" - this is a known JavaScript bug.'
                },
                {
                    id: 12,
                    text: 'Which keyword is used to create a class in ES6?',
                    options: ['class', 'function', 'object', 'new'],
                    correctAnswer: 0,
                    explanation: 'ES6 introduced the "class" keyword for creating classes.'
                },
                {
                    id: 13,
                    text: 'What is the purpose of "this" keyword?',
                    options: ['Refers to current object', 'Creates a new object', 'Calls a function', 'Defines a variable'],
                    correctAnswer: 0,
                    explanation: '"this" refers to the object that is executing the current function.'
                },
                {
                    id: 14,
                    text: 'What is a Promise in JavaScript?',
                    options: ['A callback function', 'An object representing async operation', 'A type of loop', 'An error handler'],
                    correctAnswer: 1,
                    explanation: 'Promises represent the eventual completion of async operations.'
                },
                {
                    id: 15,
                    text: 'Which method converts JSON string to JavaScript object?',
                    options: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'JSON.object()'],
                    correctAnswer: 1,
                    explanation: 'JSON.parse() parses a JSON string and returns a JavaScript object.'
                },
                {
                    id: 16,
                    text: 'What is the output of: 5 + "5"?',
                    options: ['10', '"55"', 'Error', 'undefined'],
                    correctAnswer: 1,
                    explanation: 'JavaScript converts number to string and concatenates.'
                },
                {
                    id: 17,
                    text: 'What is an arrow function?',
                    options: ['A shorter function syntax', 'A type of loop', 'A debugging tool', 'A CSS selector'],
                    correctAnswer: 0,
                    explanation: 'Arrow functions provide a concise syntax for writing functions.'
                },
                {
                    id: 18,
                    text: 'What does "use strict" do?',
                    options: ['Enables strict mode', 'Imports modules', 'Declares variables', 'Creates a function'],
                    correctAnswer: 0,
                    explanation: '"use strict" enables strict mode with better error checking.'
                },
                {
                    id: 19,
                    text: 'Which built-in method removes the last element from an array?',
                    options: ['push()', 'pop()', 'shift()', 'slice()'],
                    correctAnswer: 1,
                    explanation: 'pop() removes the last element and returns it.'
                },
                {
                    id: 20,
                    text: 'What is event delegation?',
                    options: ['Managing events on parent', 'Creating custom events', 'Stopping propagation', 'Event listeners'],
                    correctAnswer: 0,
                    explanation: 'Event delegation uses event bubbling to handle events on parent elements.'
                }
            ]
        };
    }
    
    // Python Quiz (25 questions)
    static getPythonQuiz() {
        return {
            id: 2,
            title: 'Python Programming',
            timeLimit: 35,
            questions: [
                {
                    id: 1,
                    text: 'What is Python?',
                    options: ['A snake', 'A programming language', 'A framework', 'A database'],
                    correctAnswer: 1,
                    explanation: 'Python is a high-level, interpreted programming language.'
                },
                {
                    id: 2,
                    text: 'Which symbol is used for comments in Python?',
                    options: ['//', '#', '/* */', '<!-- -->'],
                    correctAnswer: 1,
                    explanation: 'Python uses # for single-line comments.'
                },
                {
                    id: 3,
                    text: 'What is the correct file extension for Python files?',
                    options: ['.pyth', '.pt', '.py', '.p'],
                    correctAnswer: 2,
                    explanation: 'Python files use the .py extension.'
                },
                {
                    id: 4,
                    text: 'What is the output of: print(2 ** 3)?',
                    options: ['6', '8', '9', '5'],
                    correctAnswer: 1,
                    explanation: '** is the exponentiation operator, so 2**3 = 8.'
                },
                {
                    id: 5,
                    text: 'Which of the following is a mutable data type?',
                    options: ['tuple', 'string', 'list', 'int'],
                    correctAnswer: 2,
                    explanation: 'Lists are mutable, meaning they can be changed after creation.'
                },
                {
                    id: 6,
                    text: 'What is the correct way to create a function in Python?',
                    options: ['function myFunc():', 'def myFunc():', 'create myFunc():', 'new myFunc():'],
                    correctAnswer: 1,
                    explanation: 'The "def" keyword is used to define functions in Python.'
                },
                {
                    id: 7,
                    text: 'What does "PEP 8" refer to?',
                    options: ['Python version', 'Style guide', 'Library', 'Framework'],
                    correctAnswer: 1,
                    explanation: 'PEP 8 is Python\'s style guide for writing readable code.'
                },
                {
                    id: 8,
                    text: 'What is the output of: len([1, 2, 3])?',
                    options: ['2', '3', '4', '1'],
                    correctAnswer: 1,
                    explanation: 'len() returns the number of items in a list.'
                },
                {
                    id: 9,
                    text: 'Which keyword is used to import modules?',
                    options: ['include', 'import', 'using', 'require'],
                    correctAnswer: 1,
                    explanation: 'Python uses the "import" keyword to include modules.'
                },
                {
                    id: 10,
                    text: 'What is a tuple?',
                    options: ['Mutable sequence', 'Immutable sequence', 'Key-value pair', 'Function'],
                    correctAnswer: 1,
                    explanation: 'Tuples are immutable sequences in Python.'
                },
                {
                    id: 11,
                    text: 'What does "lambda" create?',
                    options: ['Class', 'Function', 'Anonymous function', 'Loop'],
                    correctAnswer: 2,
                    explanation: 'lambda creates small anonymous functions.'
                },
                {
                    id: 12,
                    text: 'What is list comprehension?',
                    options: ['Creating lists concisely', 'Copying lists', 'Deleting lists', 'Sorting lists'],
                    correctAnswer: 0,
                    explanation: 'List comprehension provides a concise way to create lists.'
                },
                {
                    id: 13,
                    text: 'What is the output of: "Hello" * 3?',
                    options: ['HelloHelloHello', 'Hello3', 'Error', 'HHH'],
                    correctAnswer: 0,
                    explanation: 'The * operator repeats the string 3 times.'
                },
                {
                    id: 14,
                    text: 'Which method adds an element to a list?',
                    options: ['add()', 'insert()', 'append()', 'push()'],
                    correctAnswer: 2,
                    explanation: 'append() adds an element to the end of a list.'
                },
                {
                    id: 15,
                    text: 'What is a decorator?',
                    options: ['Function modifier', 'Variable type', 'Loop control', 'Error handler'],
                    correctAnswer: 0,
                    explanation: 'Decorators modify or enhance functions without changing their code.'
                },
                {
                    id: 16,
                    text: 'What does "isinstance()" do?',
                    options: ['Creates instance', 'Checks object type', 'Converts type', 'Deletes instance'],
                    correctAnswer: 1,
                    explanation: 'isinstance() checks if an object is an instance of a class.'
                },
                {
                    id: 17,
                    text: 'What is the purpose of "__init__" method?',
                    options: ['Constructor', 'Destructor', 'Iterator', 'Generator'],
                    correctAnswer: 0,
                    explanation: '__init__ is the constructor method in Python classes.'
                },
                {
                    id: 18,
                    text: 'What is a dictionary?',
                    options: ['List of items', 'Key-value pairs', 'Set of values', 'Tuple of items'],
                    correctAnswer: 1,
                    explanation: 'Dictionaries store data in key-value pairs.'
                },
                {
                    id: 19,
                    text: 'What does "range(5)" generate?',
                    options: ['0,1,2,3,4', '1,2,3,4,5', '0,1,2,3,4,5', '1,2,3,4'],
                    correctAnswer: 0,
                    explanation: 'range(5) generates numbers from 0 to 4.'
                },
                {
                    id: 20,
                    text: 'What is a generator?',
                    options: ['Function with yield', 'List of values', 'Dictionary', 'Class method'],
                    correctAnswer: 0,
                    explanation: 'Generators use yield to produce sequences lazily.'
                },
                {
                    id: 21,
                    text: 'What is the output of: bool([])?',
                    options: ['True', 'False', 'Error', 'None'],
                    correctAnswer: 1,
                    explanation: 'Empty sequences evaluate to False in boolean context.'
                },
                {
                    id: 22,
                    text: 'What does "zip()" function do?',
                    options: ['Compresses files', 'Combines iterables', 'Creates archive', 'Encodes data'],
                    correctAnswer: 1,
                    explanation: 'zip() combines multiple iterables into tuples.'
                },
                {
                    id: 23,
                    text: 'What is a virtual environment?',
                    options: ['Isolated Python environment', 'Virtual machine', 'Cloud service', 'Code editor'],
                    correctAnswer: 0,
                    explanation: 'Virtual environments isolate project dependencies.'
                },
                {
                    id: 24,
                    text: 'What does "pip" stand for?',
                    options: ['Python Install Package', 'Pip Installs Packages', 'Python Package Manager', 'Package Installer'],
                    correctAnswer: 1,
                    explanation: 'PIP is a recursive acronym for "Pip Installs Packages".'
                },
                {
                    id: 25,
                    text: 'What is the purpose of "if __name__ == \'__main__\'"?',
                    options: ['Check main module', 'Import module', 'Define main', 'Execute script'],
                    correctAnswer: 0,
                    explanation: 'It checks if the script is being run directly or imported.'
                }
            ]
        };
    }
    
    // Web Development Quiz (20 questions)
    static getWebDevQuiz() {
        return {
            id: 3,
            title: 'Web Development',
            timeLimit: 30,
            questions: [
                {
                    id: 1,
                    text: 'What does HTML stand for?',
                    options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'],
                    correctAnswer: 0,
                    explanation: 'HTML is the standard markup language for web pages.'
                },
                {
                    id: 2,
                    text: 'What does CSS stand for?',
                    options: ['Creative Style Sheets', 'Computer Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'],
                    correctAnswer: 2,
                    explanation: 'CSS is used to style HTML elements.'
                },
                {
                    id: 3,
                    text: 'Which tag is used for the main heading in HTML?',
                    options: ['head', 'h1', 'title', 'header'],
                    correctAnswer: 1,
                    explanation: 'h1 is the most important heading tag.'
                },
                {
                    id: 4,
                    text: 'What does "responsive design" mean?',
                    options: ['Fast loading', 'Mobile-friendly layouts', 'Secure design', 'Colorful design'],
                    correctAnswer: 1,
                    explanation: 'Responsive design adapts to different screen sizes.'
                },
                {
                    id: 5,
                    text: 'What is the correct HTML element for inserting a line break?',
                    options: ['lb', 'break', 'br', 'newline'],
                    correctAnswer: 2,
                    explanation: 'br creates a line break in HTML.'
                },
                {
                    id: 6,
                    text: 'What does HTTP stand for?',
                    options: ['Hyper Text Transfer Protocol', 'High Tech Transfer Protocol', 'Hyper Transfer Text Protocol', 'Home Transfer Protocol'],
                    correctAnswer: 0,
                    explanation: 'HTTP is the protocol for web communication.'
                },
                {
                    id: 7,
                    text: 'What is the purpose of the "alt" attribute in images?',
                    options: ['Alternative text', 'Image source', 'Image size', 'Image link'],
                    correctAnswer: 0,
                    explanation: 'Alt text is displayed if the image cannot be loaded.'
                },
                {
                    id: 8,
                    text: 'What is the Box Model in CSS?',
                    options: ['Design pattern', 'Layout model', 'Animation model', 'Color model'],
                    correctAnswer: 1,
                    explanation: 'The Box Model describes how elements are structured with margins, borders, and padding.'
                },
                {
                    id: 9,
                    text: 'What does API stand for?',
                    options: ['Application Programming Interface', 'Application Program Interface', 'Advanced Programming Interface', 'Application Process Interface'],
                    correctAnswer: 0,
                    explanation: 'APIs allow different software applications to communicate.'
                },
                {
                    id: 10,
                    text: 'What is the difference between "==" and "===" in JavaScript?',
                    options: ['No difference', 'Value vs Type comparison', 'Number vs String', 'Object vs Primitive'],
                    correctAnswer: 1,
                    explanation: '=== compares both value and type without coercion.'
                },
                {
                    id: 11,
                    text: 'What is localStorage?',
                    options: ['Server storage', 'Browser storage', 'Database', 'Cache'],
                    correctAnswer: 1,
                    explanation: 'localStorage stores data persistently in the browser.'
                },
                {
                    id: 12,
                    text: 'What is the purpose of the "viewport" meta tag?',
                    options: ['SEO optimization', 'Mobile scaling', 'Security', 'Performance'],
                    correctAnswer: 1,
                    explanation: 'The viewport meta tag controls layout on mobile browsers.'
                },
                {
                    id: 13,
                    text: 'What is a CDN?',
                    options: ['Content Delivery Network', 'Code Distribution Network', 'Cloud Data Network', 'Central Database Network'],
                    correctAnswer: 0,
                    explanation: 'CDNs distribute content across multiple servers worldwide.'
                },
                {
                    id: 14,
                    text: 'What does "AJAX" stand for?',
                    options: ['Asynchronous JavaScript and XML', 'Advanced JavaScript and XML', 'Asynchronous Java and XML', 'Active JavaScript and XML'],
                    correctAnswer: 0,
                    explanation: 'AJAX allows asynchronous web page updates.'
                },
                {
                    id: 15,
                    text: 'What is the purpose of "DOCTYPE" declaration?',
                    options: ['Document type', 'Document version', 'Document style', 'Document structure'],
                    correctAnswer: 0,
                    explanation: 'DOCTYPE tells the browser which HTML version to use.'
                },
                {
                    id: 16,
                    text: 'What is Flexbox?',
                    options: ['Layout model', 'Font system', 'Color palette', 'Animation tool'],
                    correctAnswer: 0,
                    explanation: 'Flexbox is a CSS layout model for responsive designs.'
                },
                {
                    id: 17,
                    text: 'What is a SPA?',
                    options: ['Single Page Application', 'Secure Page Application', 'Simple Page Application', 'Server Page Application'],
                    correctAnswer: 0,
                    explanation: 'SPAs load a single HTML page and dynamically update content.'
                },
                {
                    id: 18,
                    text: 'What is the purpose of "semantic HTML"?',
                    options: ['Better SEO', 'Clearer structure', 'Accessibility', 'All of the above'],
                    correctAnswer: 3,
                    explanation: 'Semantic HTML improves SEO, accessibility, and code readability.'
                },
                {
                    id: 19,
                    text: 'What is Webpack?',
                    options: ['Module bundler', 'JavaScript framework', 'CSS preprocessor', 'Database tool'],
                    correctAnswer: 0,
                    explanation: 'Webpack bundles JavaScript files for usage in browsers.'
                },
                {
                    id: 20,
                    text: 'What is CORS?',
                    options: ['Cross-Origin Resource Sharing', 'Code Resource Security', 'Cross-Origin Request System', 'Central Origin Resource System'],
                    correctAnswer: 0,
                    explanation: 'CORS allows web pages to request resources from different domains.'
                }
            ]
        };
    }
    
    // Database Quiz (18 questions)
    static getDatabaseQuiz() {
        return {
            id: 4,
            title: 'Database Design',
            timeLimit: 25,
            questions: [
                {
                    id: 1,
                    text: 'What does SQL stand for?',
                    options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
                    correctAnswer: 0,
                    explanation: 'SQL is used to communicate with databases.'
                },
                {
                    id: 2,
                    text: 'What is a Primary Key?',
                    options: ['Unique identifier for records', 'First column in table', 'Foreign reference', 'Index key'],
                    correctAnswer: 0,
                    explanation: 'A primary key uniquely identifies each record in a table.'
                },
                {
                    id: 3,
                    text: 'What is a Foreign Key?',
                    options: ['Key from another table', 'Main key in table', 'Secondary key', 'Alternate key'],
                    correctAnswer: 0,
                    explanation: 'A foreign key references a primary key in another table.'
                },
                {
                    id: 4,
                    text: 'What does "JOIN" do?',
                    options: ['Combines tables', 'Deletes records', 'Creates tables', 'Updates data'],
                    correctAnswer: 0,
                    explanation: 'JOIN combines rows from two or more tables.'
                },
                {
                    id: 5,
                    text: 'What is normalization?',
                    options: ['Organizing data efficiently', 'Backing up data', 'Encrypting data', 'Compressing data'],
                    correctAnswer: 0,
                    explanation: 'Normalization reduces data redundancy and improves integrity.'
                },
                {
                    id: 6,
                    text: 'What does "SELECT * FROM users" do?',
                    options: ['Selects all columns', 'Selects specific column', 'Deletes table', 'Creates table'],
                    correctAnswer: 0,
                    explanation: '* means all columns from the users table.'
                },
                {
                    id: 7,
                    text: 'What is a transaction?',
                    options: ['Unit of work', 'Data backup', 'Query optimization', 'Index creation'],
                    correctAnswer: 0,
                    explanation: 'A transaction is a sequence of database operations.'
                },
                {
                    id: 8,
                    text: 'What does ACID stand for?',
                    options: ['Atomicity, Consistency, Isolation, Durability', 'Atomic, Consistent, Isolated, Durable', 'Access, Control, Integrity, Data', 'All, Commands, In, Database'],
                    correctAnswer: 0,
                    explanation: 'ACID ensures reliable database transactions.'
                },
                {
                    id: 9,
                    text: 'What is an index?',
                    options: ['Performance optimization', 'Data backup', 'Security feature', 'Data type'],
                    correctAnswer: 0,
                    explanation: 'Indexes speed up data retrieval operations.'
                },
                {
                    id: 10,
                    text: 'What is the difference between DELETE and TRUNCATE?',
                    options: ['DELETE can be rolled back', 'Same operation', 'TRUNCATE is faster', 'Both A and C'],
                    correctAnswer: 3,
                    explanation: 'DELETE can be rolled back, TRUNCATE cannot but is faster.'
                },
                {
                    id: 11,
                    text: 'What is a view?',
                    options: ['Virtual table', 'Physical table', 'Index', 'Constraint'],
                    correctAnswer: 0,
                    explanation: 'A view is a virtual table based on a SELECT query.'
                },
                {
                    id: 12,
                    text: 'What does "GROUP BY" do?',
                    options: ['Groups records', 'Sorts records', 'Filters records', 'Updates records'],
                    correctAnswer: 0,
                    explanation: 'GROUP BY groups rows that have the same values.'
                },
                {
                    id: 13,
                    text: 'What is a stored procedure?',
                    options: ['Precompiled SQL code', 'Database backup', 'Query optimizer', 'Data type'],
                    correctAnswer: 0,
                    explanation: 'Stored procedures are prepared SQL code that you can save.'
                },
                {
                    id: 14,
                    text: 'What is the purpose of "HAVING" clause?',
                    options: ['Filter groups', 'Filter rows', 'Sort results', 'Join tables'],
                    correctAnswer: 0,
                    explanation: 'HAVING filters groups created by GROUP BY.'
                },
                {
                    id: 15,
                    text: 'What is a trigger?',
                    options: ['Automated action', 'Manual query', 'Backup routine', 'Security check'],
                    correctAnswer: 0,
                    explanation: 'Triggers automatically execute in response to events.'
                },
                {
                    id: 16,
                    text: 'What is the difference between INNER JOIN and LEFT JOIN?',
                    options: ['INNER returns matches only', 'LEFT returns all from left', 'Both are correct', 'None of the above'],
                    correctAnswer: 2,
                    explanation: 'INNER JOIN requires matches; LEFT JOIN keeps all left table rows.'
                },
                {
                    id: 17,
                    text: 'What is a NoSQL database?',
                    options: ['Non-relational database', 'SQL alternative', 'Cloud database', 'Object database'],
                    correctAnswer: 0,
                    explanation: 'NoSQL databases are non-relational and handle unstructured data.'
                },
                {
                    id: 18,
                    text: 'What does "WHERE" clause do?',
                    options: ['Filters records', 'Sorts records', 'Groups records', 'Joins tables'],
                    correctAnswer: 0,
                    explanation: 'WHERE filters records based on conditions.'
                }
            ]
        };
    }
    
    // React.js Quiz (22 questions)
    static getReactQuiz() {
        return {
            id: 5,
            title: 'React.js Mastery',
            timeLimit: 30,
            questions: [
                {
                    id: 1,
                    text: 'What is React?',
                    options: ['JavaScript library for UI', 'JavaScript framework', 'CSS framework', 'Database tool'],
                    correctAnswer: 0,
                    explanation: 'React is a library for building user interfaces.'
                },
                {
                    id: 2,
                    text: 'What is JSX?',
                    options: ['JavaScript XML', 'Java Syntax Extension', 'JSON Extension', 'JavaScript XHR'],
                    correctAnswer: 0,
                    explanation: 'JSX allows writing HTML-like syntax in JavaScript.'
                },
                {
                    id: 3,
                    text: 'What are components?',
                    options: ['Reusable UI pieces', 'CSS styles', 'JavaScript functions', 'HTML elements'],
                    correctAnswer: 0,
                    explanation: 'Components are the building blocks of React applications.'
                },
                {
                    id: 4,
                    text: 'What is state in React?',
                    options: ['Component data', 'CSS properties', 'HTML attributes', 'Event handlers'],
                    correctAnswer: 0,
                    explanation: 'State manages dynamic data within components.'
                },
                {
                    id: 5,
                    text: 'What are props?',
                    options: ['Read-only data passed to components', 'Component methods', 'State variables', 'Event handlers'],
                    correctAnswer: 0,
                    explanation: 'Props are read-only properties passed from parent to child.'
                },
                {
                    id: 6,
                    text: 'What is the virtual DOM?',
                    options: ['Lightweight DOM copy', 'Real browser DOM', 'CSS object model', 'JavaScript engine'],
                    correctAnswer: 0,
                    explanation: 'Virtual DOM improves performance by minimizing real DOM updates.'
                },
                {
                    id: 7,
                    text: 'What is the purpose of "useState" hook?',
                    options: ['Add state to functional components', 'Create lifecycle methods', 'Handle side effects', 'Optimize performance'],
                    correctAnswer: 0,
                    explanation: 'useState adds state management to functional components.'
                },
                {
                    id: 8,
                    text: 'What does "useEffect" do?',
                    options: ['Handles side effects', 'Manages state', 'Creates context', 'Optimizes renders'],
                    correctAnswer: 0,
                    explanation: 'useEffect runs side effects like data fetching and subscriptions.'
                },
                {
                    id: 9,
                    text: 'What is the key prop used for?',
                    options: ['Identifying list items', 'Styling elements', 'Event binding', 'State management'],
                    correctAnswer: 0,
                    explanation: 'Keys help React identify which items have changed.'
                },
                {
                    id: 10,
                    text: 'What is Redux?',
                    options: ['State management library', 'Routing library', 'Testing library', 'Build tool'],
                    correctAnswer: 0,
                    explanation: 'Redux manages application state in a predictable way.'
                },
                {
                    id: 11,
                    text: 'What is the Context API?',
                    options: ['Global state management', 'Component styling', 'API calls', 'Routing system'],
                    correctAnswer: 0,
                    explanation: 'Context API provides a way to share values between components.'
                },
                {
                    id: 12,
                    text: 'What is React Router?',
                    options: ['Routing library', 'State manager', 'UI library', 'HTTP client'],
                    correctAnswer: 0,
                    explanation: 'React Router handles navigation in React applications.'
                },
                {
                    id: 13,
                    text: 'What are hooks?',
                    options: ['Functions that let you use React features', 'CSS properties', 'HTML elements', 'JavaScript events'],
                    correctAnswer: 0,
                    explanation: 'Hooks allow using state and lifecycle in functional components.'
                },
                {
                    id: 14,
                    text: 'What is the difference between state and props?',
                    options: ['State is mutable, props are immutable', 'Both are mutable', 'Both are immutable', 'State is for classes only'],
                    correctAnswer: 0,
                    explanation: 'State can change within component; props are passed and read-only.'
                },
                {
                    id: 15,
                    text: 'What is a higher-order component?',
                    options: ['Component that returns another component', 'Function component', 'Class component', 'Pure component'],
                    correctAnswer: 0,
                    explanation: 'HOCs are functions that take a component and return an enhanced component.'
                },
                {
                    id: 16,
                    text: 'What is the purpose of "React.memo"?',
                    options: ['Memoizes component', 'Creates memo', 'Handles memory', 'Optimizes state'],
                    correctAnswer: 0,
                    explanation: 'React.memo prevents unnecessary re-renders by memoizing components.'
                },
                {
                    id: 17,
                    text: 'What is the useRef hook?',
                    options: ['Access DOM elements', 'Create refs to values', 'Both A and B', 'Handle routing'],
                    correctAnswer: 2,
                    explanation: 'useRef can access DOM elements and store mutable values.'
                },
                {
                    id: 18,
                    text: 'What is conditional rendering?',
                    options: ['Rendering based on conditions', 'Rendering all components', 'Lazy loading', 'Code splitting'],
                    correctAnswer: 0,
                    explanation: 'Conditional rendering shows different UI based on state or props.'
                },
                {
                    id: 19,
                    text: 'What is the "children" prop?',
                    options: ['Nested content', 'CSS classes', 'Event handlers', 'State values'],
                    correctAnswer: 0,
                    explanation: 'children prop represents content between component tags.'
                },
                {
                    id: 20,
                    text: 'What is Create React App?',
                    options: ['Build tool', 'State manager', 'Router', 'UI library'],
                    correctAnswer: 0,
                    explanation: 'Create React App is a tool to set up React projects quickly.'
                },
                {
                    id: 21,
                    text: 'What is server-side rendering?',
                    options: ['Rendering React on server', 'Client-side rendering', 'Pre-rendering', 'Dynamic rendering'],
                    correctAnswer: 0,
                    explanation: 'SSR renders React components on the server to improve performance and SEO.'
                },
                {
                    id: 22,
                    text: 'What is Next.js?',
                    options: ['React framework', 'State library', 'Testing tool', 'Build tool'],
                    correctAnswer: 0,
                    explanation: 'Next.js is a React framework with server-side rendering and routing.'
                }
            ]
        };
    }
    
    // General Knowledge Quiz (30 questions)
    static getGeneralKnowledgeQuiz() {
        return {
            id: 6,
            title: 'General Knowledge',
            timeLimit: 20,
            questions: [
                {
                    id: 1,
                    text: 'What is the capital of France?',
                    options: ['London', 'Berlin', 'Paris', 'Madrid'],
                    correctAnswer: 2,
                    explanation: 'Paris is the capital and largest city of France.'
                },
                {
                    id: 2,
                    text: 'Who painted the Mona Lisa?',
                    options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Rembrandt'],
                    correctAnswer: 2,
                    explanation: 'Leonardo da Vinci painted the Mona Lisa.'
                },
                {
                    id: 3,
                    text: 'What is the largest ocean on Earth?',
                    options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
                    correctAnswer: 3,
                    explanation: 'The Pacific Ocean is the largest and deepest ocean.'
                },
                {
                    id: 4,
                    text: 'Who wrote "Romeo and Juliet"?',
                    options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
                    correctAnswer: 1,
                    explanation: 'William Shakespeare wrote Romeo and Juliet in 1597.'
                },
                {
                    id: 5,
                    text: 'What is the tallest mountain in the world?',
                    options: ['K2', 'Kangchenjunga', 'Everest', 'Makalu'],
                    correctAnswer: 2,
                    explanation: 'Mount Everest is 8,848 meters tall.'
                },
                {
                    id: 6,
                    text: 'Which planet is known as the Red Planet?',
                    options: ['Mars', 'Jupiter', 'Venus', 'Saturn'],
                    correctAnswer: 0,
                    explanation: 'Mars appears red due to iron oxide on its surface.'
                },
                {
                    id: 7,
                    text: 'What is the smallest country in the world?',
                    options: ['Monaco', 'San Marino', 'Vatican City', 'Malta'],
                    correctAnswer: 2,
                    explanation: 'Vatican City is 0.44 square kilometers.'
                },
                {
                    id: 8,
                    text: 'Who discovered penicillin?',
                    options: ['Marie Curie', 'Alexander Fleming', 'Louis Pasteur', 'Albert Einstein'],
                    correctAnswer: 1,
                    explanation: 'Alexander Fleming discovered penicillin in 1928.'
                },
                {
                    id: 9,
                    text: 'What is the longest river in the world?',
                    options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
                    correctAnswer: 1,
                    explanation: 'The Nile River is approximately 6,650 km long.'
                },
                {
                    id: 10,
                    text: 'Which element has the chemical symbol "O"?',
                    options: ['Gold', 'Oxygen', 'Osmium', 'Silver'],
                    correctAnswer: 1,
                    explanation: 'O is the chemical symbol for Oxygen.'
                },
                {
                    id: 11,
                    text: 'Who painted the Sistine Chapel ceiling?',
                    options: ['Raphael', 'Michelangelo', 'Donatello', 'Botticelli'],
                    correctAnswer: 1,
                    explanation: 'Michelangelo painted the Sistine Chapel ceiling between 1508-1512.'
                },
                {
                    id: 12,
                    text: 'What is the currency of Japan?',
                    options: ['Yuan', 'Won', 'Yen', 'Dollar'],
                    correctAnswer: 2,
                    explanation: 'The Japanese Yen is Japan\'s currency.'
                },
                {
                    id: 13,
                    text: 'What is the fastest land animal?',
                    options: ['Lion', 'Cheetah', 'Leopard', 'Tiger'],
                    correctAnswer: 1,
                    explanation: 'Cheetahs can reach speeds up to 120 km/h.'
                },
                {
                    id: 14,
                    text: 'Who developed the theory of relativity?',
                    options: ['Isaac Newton', 'Albert Einstein', 'Galileo Galilei', 'Nikola Tesla'],
                    correctAnswer: 1,
                    explanation: 'Einstein developed special and general relativity.'
                },
                {
                    id: 15,
                    text: 'What is the national sport of Canada?',
                    options: ['Basketball', 'Lacrosse', 'Ice Hockey', 'Soccer'],
                    correctAnswer: 1,
                    explanation: 'Lacrosse is Canada\'s official summer sport.'
                },
                {
                    id: 16,
                    text: 'Which year did World War II end?',
                    options: ['1943', '1944', '1945', '1946'],
                    correctAnswer: 2,
                    explanation: 'WWII ended in 1945 after the atomic bombings of Japan.'
                },
                {
                    id: 17,
                    text: 'What is the largest desert in the world?',
                    options: ['Sahara', 'Gobi', 'Antarctic', 'Arabian'],
                    correctAnswer: 2,
                    explanation: 'The Antarctic Desert is the largest at 14.2 million km².'
                },
                {
                    id: 18,
                    text: 'Who invented the telephone?',
                    options: ['Thomas Edison', 'Alexander Bell', 'Nikola Tesla', 'Guglielmo Marconi'],
                    correctAnswer: 1,
                    explanation: 'Alexander Graham Bell patented the telephone in 1876.'
                },
                {
                    id: 19,
                    text: 'What is the hardest natural substance?',
                    options: ['Iron', 'Diamond', 'Gold', 'Platinum'],
                    correctAnswer: 1,
                    explanation: 'Diamond is the hardest natural material.'
                },
                {
                    id: 20,
                    text: 'Which country gifted the Statue of Liberty to the USA?',
                    options: ['England', 'Spain', 'France', 'Germany'],
                    correctAnswer: 2,
                    explanation: 'France gifted the statue in 1886 for American independence.'
                },
                {
                    id: 21,
                    text: 'What is the largest continent by area?',
                    options: ['Africa', 'Asia', 'North America', 'Europe'],
                    correctAnswer: 1,
                    explanation: 'Asia covers 44.58 million km².'
                },
                {
                    id: 22,
                    text: 'Who wrote "1984"?',
                    options: ['George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'Philip Dick'],
                    correctAnswer: 0,
                    explanation: 'George Orwell published "1984" in 1949.'
                },
                {
                    id: 23,
                    text: 'What is the world\'s largest mammal?',
                    options: ['Elephant', 'Blue Whale', 'Great White Shark', 'Giraffe'],
                    correctAnswer: 1,
                    explanation: 'Blue whales can grow up to 30 meters long.'
                },
                {
                    id: 24,
                    text: 'What is the capital of Brazil?',
                    options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
                    correctAnswer: 2,
                    explanation: 'Brasília became the capital in 1960.'
                },
                {
                    id: 25,
                    text: 'Who painted "Starry Night"?',
                    options: ['Picasso', 'Van Gogh', 'Monet', 'Degas'],
                    correctAnswer: 1,
                    explanation: 'Vincent van Gogh painted "Starry Night" in 1889.'
                },
                {
                    id: 26,
                    text: 'What is the chemical symbol for Gold?',
                    options: ['Go', 'Gd', 'Au', 'Ag'],
                    correctAnswer: 2,
                    explanation: 'Au comes from Latin "aurum".'
                },
                {
                    id: 27,
                    text: 'Which country is known as the "Land of the Rising Sun"?',
                    options: ['China', 'Korea', 'Japan', 'Thailand'],
                    correctAnswer: 2,
                    explanation: 'Japan is called "Land of the Rising Sun" in Japanese.'
                },
                {
                    id: 28,
                    text: 'Who was the first person to walk on the moon?',
                    options: ['Buzz Aldrin', 'Neil Armstrong', 'Michael Collins', 'Yuri Gagarin'],
                    correctAnswer: 1,
                    explanation: 'Neil Armstrong walked on the moon in 1969.'
                },
                {
                    id: 29,
                    text: 'What is the longest bone in the human body?',
                    options: ['Skull', 'Spine', 'Femur', 'Rib'],
                    correctAnswer: 2,
                    explanation: 'The femur is the longest and strongest bone.'
                },
                {
                    id: 30,
                    text: 'Which company created the iPhone?',
                    options: ['Samsung', 'Google', 'Apple', 'Microsoft'],
                    correctAnswer: 2,
                    explanation: 'Apple released the first iPhone in 2007.'
                }
            ]
        };
    }
    
    // Data Structures & Algorithms Quiz (25 questions)
    static getDSAQuiz() {
        return {
            id: 7,
            title: 'Data Structures & Algorithms',
            timeLimit: 45,
            questions: [
                {
                    id: 1,
                    text: 'What is the time complexity of binary search?',
                    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
                    correctAnswer: 2,
                    explanation: 'Binary search runs in logarithmic time.'
                },
                {
                    id: 2,
                    text: 'What is a stack?',
                    options: ['LIFO data structure', 'FIFO data structure', 'Tree structure', 'Graph structure'],
                    correctAnswer: 0,
                    explanation: 'Stack is Last In, First Out (LIFO).'
                },
                {
                    id: 3,
                    text: 'What is a queue?',
                    options: ['LIFO data structure', 'FIFO data structure', 'Tree structure', 'Graph structure'],
                    correctAnswer: 1,
                    explanation: 'Queue is First In, First Out (FIFO).'
                },
                {
                    id: 4,
                    text: 'What is the time complexity of bubble sort?',
                    options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
                    correctAnswer: 2,
                    explanation: 'Bubble sort has quadratic time complexity in worst case.'
                },
                {
                    id: 5,
                    text: 'What is a linked list?',
                    options: ['Linear data structure', 'Tree structure', 'Hash table', 'Array'],
                    correctAnswer: 0,
                    explanation: 'Linked lists consist of nodes pointing to next node.'
                },
                {
                    id: 6,
                    text: 'What is a hash table?',
                    options: ['Key-value storage', 'Linear list', 'Tree structure', 'Graph'],
                    correctAnswer: 0,
                    explanation: 'Hash tables store key-value pairs for fast lookup.'
                },
                {
                    id: 7,
                    text: 'What is recursion?',
                    options: ['Function calling itself', 'Loop iteration', 'Data structure', 'Sorting algorithm'],
                    correctAnswer: 0,
                    explanation: 'Recursion occurs when a function calls itself.'
                },
                {
                    id: 8,
                    text: 'What is the best-case time complexity of quicksort?',
                    options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
                    correctAnswer: 0,
                    explanation: 'Quicksort achieves O(n log n) in best and average cases.'
                },
                {
                    id: 9,
                    text: 'What is a binary tree?',
                    options: ['Tree with max 2 children', 'Tree with 3 children', 'Linear structure', 'Graph'],
                    correctAnswer: 0,
                    explanation: 'Binary trees have nodes with up to two children.'
                },
                {
                    id: 10,
                    text: 'What is the space complexity of an algorithm?',
                    options: ['Memory usage', 'Time usage', 'Speed', 'Efficiency'],
                    correctAnswer: 0,
                    explanation: 'Space complexity measures memory required.'
                },
                {
                    id: 11,
                    text: 'What is dynamic programming?',
                    options: ['Optimizing recursive solutions', 'Dynamic memory allocation', 'Runtime polymorphism', 'Code generation'],
                    correctAnswer: 0,
                    explanation: 'DP optimizes by storing subproblem results.'
                },
                {
                    id: 12,
                    text: 'What is a graph?',
                    options: ['Nodes and edges', 'Tree structure', 'Array of lists', 'Hash table'],
                    correctAnswer: 0,
                    explanation: 'Graphs consist of vertices connected by edges.'
                },
                {
                    id: 13,
                    text: 'What is the time complexity of merge sort?',
                    options: ['O(n log n)', 'O(n²)', 'O(2ⁿ)', 'O(n)'],
                    correctAnswer: 0,
                    explanation: 'Merge sort always runs in O(n log n) time.'
                },
                {
                    id: 14,
                    text: 'What is a priority queue?',
                    options: ['Queue with priority order', 'Normal queue', 'Stack', 'Array'],
                    correctAnswer: 0,
                    explanation: 'Elements in priority queue are processed by priority.'
                },
                {
                    id: 15,
                    text: 'What is BFS?',
                    options: ['Breadth-First Search', 'Binary Search', 'Best-First Search', 'Backtracking'],
                    correctAnswer: 0,
                    explanation: 'BFS explores graph level by level.'
                },
                {
                    id: 16,
                    text: 'What is DFS?',
                    options: ['Depth-First Search', 'Data-First Search', 'Double Search', 'Dynamic Search'],
                    correctAnswer: 0,
                    explanation: 'DFS explores as far as possible along each branch.'
                },
                {
                    id: 17,
                    text: 'What is the worst-case time complexity of hash table lookup?',
                    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
                    correctAnswer: 1,
                    explanation: 'In worst case with collisions, it can be O(n).'
                },
                {
                    id: 18,
                    text: 'What is a heap?',
                    options: ['Tree-based structure', 'Array structure', 'Linked list', 'Queue'],
                    correctAnswer: 0,
                    explanation: 'Heaps are complete binary trees with heap property.'
                },
                {
                    id: 19,
                    text: 'What is Dijkstra\'s algorithm used for?',
                    options: ['Shortest path', 'Minimum spanning tree', 'Sorting', 'Searching'],
                    correctAnswer: 0,
                    explanation: 'Dijkstra finds shortest paths in weighted graphs.'
                },
                {
                    id: 20,
                    text: 'What is the time complexity of linear search?',
                    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                    correctAnswer: 2,
                    explanation: 'Linear search checks each element sequentially.'
                },
                {
                    id: 21,
                    text: 'What is a balanced tree?',
                    options: ['Height difference ≤ 1', 'Equal nodes', 'Same levels', 'Complete tree'],
                    correctAnswer: 0,
                    explanation: 'Balanced trees maintain O(log n) operations.'
                },
                {
                    id: 22,
                    text: 'What is hashing?',
                    options: ['Mapping data to fixed size', 'Sorting data', 'Searching data', 'Encrypting data'],
                    correctAnswer: 0,
                    explanation: 'Hashing maps arbitrary data to fixed-size values.'
                },
                {
                    id: 23,
                    text: 'What is Big O notation used for?',
                    options: ['Algorithm complexity', 'Code structure', 'Data types', 'Memory allocation'],
                    correctAnswer: 0,
                    explanation: 'Big O describes algorithm performance scaling.'
                },
                {
                    id: 24,
                    text: 'What is backtracking?',
                    options: ['Solving incrementally', 'Dynamic programming', 'Greedy approach', 'Divide and conquer'],
                    correctAnswer: 0,
                    explanation: 'Backtracking builds solutions incrementally and backtracks.'
                },
                {
                    id: 25,
                    text: 'What is the time complexity of accessing an array element?',
                    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
                    correctAnswer: 0,
                    explanation: 'Array access by index is constant time.'
                }
            ]
        };
    }
    
    // Cloud Computing Quiz (20 questions)
    static getCloudComputingQuiz() {
        return {
            id: 8,
            title: 'Cloud Computing',
            timeLimit: 30,
            questions: [
                {
                    id: 1,
                    text: 'What is cloud computing?',
                    options: ['On-demand computing services', 'Local computing', 'Desktop software', 'Mobile apps'],
                    correctAnswer: 0,
                    explanation: 'Cloud provides on-demand IT resources over the internet.'
                },
                {
                    id: 2,
                    text: 'What does SaaS stand for?',
                    options: ['Software as a Service', 'System as Service', 'Security as Service', 'Storage as Service'],
                    correctAnswer: 0,
                    explanation: 'SaaS delivers software applications over the internet.'
                },
                {
                    id: 3,
                    text: 'What is IaaS?',
                    options: ['Infrastructure as a Service', 'Internet as Service', 'Integration as Service', 'Identity as Service'],
                    correctAnswer: 0,
                    explanation: 'IaaS provides virtualized computing resources.'
                },
                {
                    id: 4,
                    text: 'What is PaaS?',
                    options: ['Platform as a Service', 'Product as Service', 'Process as Service', 'Program as Service'],
                    correctAnswer: 0,
                    explanation: 'PaaS provides platforms for developing applications.'
                },
                {
                    id: 5,
                    text: 'Which cloud model includes multiple cloud providers?',
                    options: ['Public', 'Private', 'Hybrid', 'Multi-cloud'],
                    correctAnswer: 3,
                    explanation: 'Multi-cloud uses multiple cloud providers.'
                },
                {
                    id: 6,
                    text: 'What is AWS?',
                    options: ['Amazon Web Services', 'Apple Web Services', 'Advanced Web Services', 'All Web Services'],
                    correctAnswer: 0,
                    explanation: 'AWS is Amazon\'s cloud computing platform.'
                },
                {
                    id: 7,
                    text: 'What is Azure?',
                    options: ['Microsoft cloud platform', 'Google cloud', 'Amazon service', 'IBM cloud'],
                    correctAnswer: 0,
                    explanation: 'Azure is Microsoft\'s cloud computing service.'
                },
                {
                    id: 8,
                    text: 'What is serverless computing?',
                    options: ['No server management', 'No servers', 'Virtual servers', 'Physical servers'],
                    correctAnswer: 0,
                    explanation: 'Serverless abstracts server management away.'
                },
                {
                    id: 9,
                    text: 'What is a container?',
                    options: ['Lightweight virtualization', 'Virtual machine', 'Server hardware', 'Database'],
                    correctAnswer: 0,
                    explanation: 'Containers package code and dependencies together.'
                },
                {
                    id: 10,
                    text: 'What is Docker?',
                    options: ['Container platform', 'Cloud provider', 'Database system', 'Programming language'],
                    correctAnswer: 0,
                    explanation: 'Docker is a popular containerization platform.'
                },
                {
                    id: 11,
                    text: 'What is Kubernetes?',
                    options: ['Container orchestration', 'Container runtime', 'Cloud storage', 'Database'],
                    correctAnswer: 0,
                    explanation: 'Kubernetes manages containerized applications.'
                },
                {
                    id: 12,
                    text: 'What is elasticity in cloud computing?',
                    options: ['Auto-scaling resources', 'Fixed resources', 'Manual scaling', 'Resource limits'],
                    correctAnswer: 0,
                    explanation: 'Elasticity automatically adjusts resources based on demand.'
                },
                {
                    id: 13,
                    text: 'What is a Virtual Machine?',
                    options: ['Software emulation of computer', 'Physical computer', 'Cloud service', 'Container'],
                    correctAnswer: 0,
                    explanation: 'VMs emulate physical computers on shared hardware.'
                },
                {
                    id: 14,
                    text: 'What is load balancing?',
                    options: ['Distributing network traffic', 'Balancing storage', 'CPU management', 'Memory allocation'],
                    correctAnswer: 0,
                    explanation: 'Load balancers distribute traffic across servers.'
                },
                {
                    id: 15,
                    text: 'What is a CDN?',
                    options: ['Content Delivery Network', 'Cloud Data Network', 'Central Database Network', 'Code Distribution'],
                    correctAnswer: 0,
                    explanation: 'CDNs deliver content from servers close to users.'
                },
                {
                    id: 16,
                    text: 'What is cloud storage?',
                    options: ['Data stored remotely', 'Local storage', 'External hard drive', 'USB drive'],
                    correctAnswer: 0,
                    explanation: 'Cloud storage stores data on remote servers.'
                },
                {
                    id: 17,
                    text: 'What is a cloud region?',
                    options: ['Geographic area', 'Data center', 'Availability zone', 'Server cluster'],
                    correctAnswer: 0,
                    explanation: 'Regions are geographic areas with cloud infrastructure.'
                },
                {
                    id: 18,
                    text: 'What is disaster recovery in cloud?',
                    options: ['Backup and restore', 'Security measures', 'Load balancing', 'Auto-scaling'],
                    correctAnswer: 0,
                    explanation: 'Cloud DR ensures business continuity after disasters.'
                },
                {
                    id: 19,
                    text: 'What is API gateway?',
                    options: ['API management tool', 'Database gateway', 'File gateway', 'Storage gateway'],
                    correctAnswer: 0,
                    explanation: 'API Gateway handles API requests, authentication, and rate limiting.'
                },
                {
                    id: 20,
                    text: 'What is cloud migration?',
                    options: ['Moving to cloud', 'Cloud backup', 'Cloud scaling', 'Cloud security'],
                    correctAnswer: 0,
                    explanation: 'Migration moves applications and data to the cloud.'
                }
            ]
        };
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizAPI;
}