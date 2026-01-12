/**
 * Enumeration of all token types in the Lox language.
 *
 * These represent the different kinds of lexical elements that can appear
 * in Lox source code.
 */
export enum TokenType {
  // Single-character tokens
  LEFT_PAREN,    // (
  RIGHT_PAREN,   // )
  LEFT_BRACE,    // {
  RIGHT_BRACE,   // }
  COMMA,         // ,
  DOT,           // .
  MINUS,         // -
  PLUS,          // +
  SEMICOLON,     // ;
  SLASH,         // /
  STAR,          // *

  // One or two character tokens
  BANG,          // !
  BANG_EQUAL,    // !=
  EQUAL,         // =
  EQUAL_EQUAL,   // ==
  GREATER,       // >
  GREATER_EQUAL, // >=
  LESS,          // <
  LESS_EQUAL,    // <=

  // Literals
  IDENTIFIER,    // variable names, function names, etc.
  STRING,        // "string literals"
  NUMBER,        // 123, 45.67

  // Keywords
  AND,           // and
  CLASS,         // class
  ELSE,          // else
  FALSE,         // false
  FUN,           // fun
  FOR,           // for
  IF,            // if
  NIL,           // nil
  OR,            // or
  PRINT,         // print
  RETURN,        // return
  SUPER,         // super
  THIS,          // this
  TRUE,          // true
  VAR,           // var
  WHILE,         // while

  EOF,           // End of file
}
