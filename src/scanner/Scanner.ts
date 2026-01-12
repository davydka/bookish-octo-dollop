import { Token } from '../types/Token';
import { TokenType } from '../types/TokenType';
import Lox from '../main';

/**
 * Scanner (Lexer) for the Lox language.
 *
 * The scanner takes raw source code and breaks it into tokens.
 * It walks through the source character by character, grouping
 * characters into meaningful lexemes.
 */
export class Scanner {
  private readonly source: string;
  private readonly tokens: Token[] = [];

  // Scanning state
  private start = 0;    // Points to first character of lexeme being scanned
  private current = 0;  // Points to current character being considered
  private line = 1;     // Tracks current line number for error reporting

  // Map of reserved keywords
  private static readonly keywords = new Map<string, TokenType>([
    ['and', TokenType.AND],
    ['class', TokenType.CLASS],
    ['else', TokenType.ELSE],
    ['false', TokenType.FALSE],
    ['for', TokenType.FOR],
    ['fun', TokenType.FUN],
    ['if', TokenType.IF],
    ['nil', TokenType.NIL],
    ['or', TokenType.OR],
    ['print', TokenType.PRINT],
    ['return', TokenType.RETURN],
    ['super', TokenType.SUPER],
    ['this', TokenType.THIS],
    ['true', TokenType.TRUE],
    ['var', TokenType.VAR],
    ['while', TokenType.WHILE],
  ]);

  constructor(source: string) {
    this.source = source;
  }

  /**
   * Scans the entire source and returns a list of tokens.
   */
  scanTokens(): Token[] {
    while (!this.isAtEnd()) {
      // We're at the beginning of the next lexeme
      this.start = this.current;
      this.scanToken();
    }

    // Add EOF token at the end
    this.tokens.push(new Token(TokenType.EOF, '', null, this.line));
    return this.tokens;
  }

  /**
   * Scans a single token.
   * This is where we'll add logic for different token types.
   */
  private scanToken(): void {
    const c = this.advance();

    switch (c) {
      // Single-character tokens
      case '(':
        this.addToken(TokenType.LEFT_PAREN);
        break;
      case ')':
        this.addToken(TokenType.RIGHT_PAREN);
        break;
      case '{':
        this.addToken(TokenType.LEFT_BRACE);
        break;
      case '}':
        this.addToken(TokenType.RIGHT_BRACE);
        break;
      case ',':
        this.addToken(TokenType.COMMA);
        break;
      case '.':
        this.addToken(TokenType.DOT);
        break;
      case '-':
        this.addToken(TokenType.MINUS);
        break;
      case '+':
        this.addToken(TokenType.PLUS);
        break;
      case ';':
        this.addToken(TokenType.SEMICOLON);
        break;
      case '*':
        this.addToken(TokenType.STAR);
        break;

      // One or two character tokens
      case '!':
        this.addToken(this.match('=') ? TokenType.BANG_EQUAL : TokenType.BANG);
        break;
      case '=':
        this.addToken(this.match('=') ? TokenType.EQUAL_EQUAL : TokenType.EQUAL);
        break;
      case '<':
        this.addToken(this.match('=') ? TokenType.LESS_EQUAL : TokenType.LESS);
        break;
      case '>':
        this.addToken(this.match('=') ? TokenType.GREATER_EQUAL : TokenType.GREATER);
        break;
      case '/':
        // Check if it's a comment (//) or division (/)
        if (this.match('/')) {
          // It's a comment - consume until end of line
          while (this.peek() !== '\n' && !this.isAtEnd()) {
            this.advance();
          }
        } else {
          // It's division
          this.addToken(TokenType.SLASH);
        }
        break;

      // Whitespace - ignore but track line numbers
      case ' ':
      case '\r':
      case '\t':
        // Ignore whitespace
        break;

      case '\n':
        this.line++;
        break;

      // String literals
      case '"':
        this.scanString();
        break;

      default:
        // Check if it's a number
        if (this.isDigit(c)) {
          this.scanNumber();
        } else if (this.isAlpha(c)) {
          // It's an identifier or keyword
          this.scanIdentifier();
        } else {
          Lox.error(this.line, `Unexpected character: ${c}`);
        }
        break;
    }
  }

  // === Helper Methods ===

  /**
   * Checks if we've reached the end of the source.
   */
  private isAtEnd(): boolean {
    return this.current >= this.source.length;
  }

  /**
   * Consumes and returns the current character, then advances.
   */
  private advance(): string {
    return this.source.charAt(this.current++);
  }

  /**
   * Adds a token without a literal value.
   */
  private addToken(type: TokenType): void {
    this.addTokenWithLiteral(type, null);
  }

  /**
   * Adds a token with a literal value.
   */
  private addTokenWithLiteral(type: TokenType, literal: unknown): void {
    const text = this.source.substring(this.start, this.current);
    this.tokens.push(new Token(type, text, literal, this.line));
  }

  /**
   * Returns the current character without consuming it (lookahead).
   */
  private peek(): string {
    if (this.isAtEnd()) return '\0';
    return this.source.charAt(this.current);
  }

  /**
   * Conditional advance - only consumes current character if it matches expected.
   * Used for two-character operators like != and ==
   */
  private match(expected: string): boolean {
    if (this.isAtEnd()) return false;
    if (this.source.charAt(this.current) !== expected) return false;

    this.current++;
    return true;
  }

  /**
   * Checks if a character is a digit (0-9).
   */
  private isDigit(c: string): boolean {
    return c >= '0' && c <= '9';
  }

  /**
   * Checks if a character is alphabetic (a-z, A-Z) or underscore.
   * In Lox, identifiers can start with a letter or underscore.
   */
  private isAlpha(c: string): boolean {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_';
  }

  /**
   * Checks if a character is alphanumeric or underscore.
   */
  private isAlphaNumeric(c: string): boolean {
    return this.isAlpha(c) || this.isDigit(c);
  }

  /**
   * Scans a number literal.
   * Handles both integers (123) and decimals (123.45).
   */
  private scanNumber(): void {
    // Consume all digits
    while (this.isDigit(this.peek())) {
      this.advance();
    }

    // Look for decimal point followed by more digits
    if (this.peek() === '.' && this.isDigit(this.peekNext())) {
      // Consume the '.'
      this.advance();

      // Consume fractional digits
      while (this.isDigit(this.peek())) {
        this.advance();
      }
    }

    // Parse the number and store its value
    const value = parseFloat(this.source.substring(this.start, this.current));
    this.addTokenWithLiteral(TokenType.NUMBER, value);
  }

  /**
   * Scans a string literal.
   * Strings are enclosed in double quotes and can span multiple lines.
   */
  private scanString(): void {
    // Keep consuming characters until we hit the closing quote or EOF
    while (this.peek() !== '"' && !this.isAtEnd()) {
      // Lox strings can span multiple lines
      if (this.peek() === '\n') {
        this.line++;
      }
      this.advance();
    }

    // Check for unterminated string
    if (this.isAtEnd()) {
      Lox.error(this.line, 'Unterminated string.');
      return;
    }

    // Consume the closing "
    this.advance();

    // Extract the string value (without the surrounding quotes)
    const value = this.source.substring(this.start + 1, this.current - 1);
    this.addTokenWithLiteral(TokenType.STRING, value);
  }

  /**
   * Scans an identifier or keyword.
   * First, we consume all alphanumeric characters.
   * Then we check if the text matches a keyword, otherwise it's an identifier.
   */
  private scanIdentifier(): void {
    // Consume all alphanumeric characters
    while (this.isAlphaNumeric(this.peek())) {
      this.advance();
    }

    // Get the text and check if it's a keyword
    const text = this.source.substring(this.start, this.current);
    const type = Scanner.keywords.get(text) || TokenType.IDENTIFIER;

    this.addToken(type);
  }

  /**
   * Looks ahead two characters (used for decimal point in numbers).
   */
  private peekNext(): string {
    if (this.current + 1 >= this.source.length) return '\0';
    return this.source.charAt(this.current + 1);
  }
}
