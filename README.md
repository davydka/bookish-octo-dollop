# Lox TypeScript Interpreter

A TypeScript implementation of the Lox programming language from [Crafting Interpreters](https://craftinginterpreters.com/) by Bob Nystrom.

## About

This project is a learning journey through building a complete programming language interpreter. We're implementing the Lox language using TypeScript, following the first part of the Crafting Interpreters book (the tree-walk interpreter).

## Project Structure

```
.
├── src/
│   ├── scanner/      # Lexical analysis (tokenization)
│   ├── parser/       # Syntax analysis (AST generation)
│   ├── ast/          # Abstract Syntax Tree definitions
│   ├── interpreter/  # Tree-walk interpreter (evaluation)
│   ├── environment/  # Variable scoping and storage
│   ├── types/        # Shared TypeScript types
│   └── main.ts       # CLI entry point (REPL + file runner)
├── tests/            # Unit tests
├── examples/         # Sample .lox programs
└── dist/             # Compiled JavaScript output
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

### Running the Interpreter

```bash
# Run REPL (interactive mode)
npm run dev

# Run a Lox file
npm run dev examples/hello.lox

# Or use the compiled version
npm start examples/hello.lox
```

### Development

```bash
# Watch mode (auto-restart on changes)
npm run watch

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate test coverage
npm run test:coverage

# Clean build artifacts
npm clean
```

## Implementation Roadmap

### Phase 1: Scanner (Lexer) ✓ TODO
- [ ] Token types definition
- [ ] Scanner class
- [ ] Lexical analysis
- [ ] Error reporting
- [ ] Tests for scanner

### Phase 2: Abstract Syntax Tree ✓ TODO
- [ ] Expression types
- [ ] Visitor pattern
- [ ] AST printer (for debugging)
- [ ] Tests for AST

### Phase 3: Parser ✓ TODO
- [ ] Recursive descent parser
- [ ] Expression parsing
- [ ] Statement parsing
- [ ] Error recovery
- [ ] Tests for parser

### Phase 4: Interpreter ✓ TODO
- [ ] Expression evaluation
- [ ] Statement execution
- [ ] Environment (variable storage)
- [ ] Runtime error handling
- [ ] Tests for interpreter

### Phase 5: Additional Features ✓ TODO
- [ ] Functions
- [ ] Closures
- [ ] Classes
- [ ] Inheritance

## Learning Resources

- **[Crafting Interpreters](https://craftinginterpreters.com/)** - The primary resource
- **[The Lox Language](https://craftinginterpreters.com/the-lox-language.html)** - Language specification
- **[TypeScript Documentation](https://www.typescriptlang.org/docs/)** - For TypeScript-specific features

## The Lox Language

Lox is a dynamically typed, garbage-collected scripting language with:
- C-style syntax
- First-class functions
- Closures
- Classes with inheritance
- Automatic memory management

Example Lox code:
```lox
// Variables
var greeting = "Hello";
var name = "World";
print greeting + ", " + name + "!";

// Functions
fun fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Classes
class Person {
  init(name) {
    this.name = name;
  }

  greet() {
    print "Hello, " + this.name + "!";
  }
}

var person = Person("Alice");
person.greet();
```

## Contributing

This is a learning project, but suggestions and improvements are welcome!

## License

ISC
