import { TokenType } from './TokenType';

/**
 * Represents a single token in the source code.
 *
 * A token consists of:
 * - type: What kind of token it is (keyword, operator, literal, etc.)
 * - lexeme: The actual text from the source code
 * - literal: The runtime value (for literals like numbers and strings)
 * - line: The line number where this token appears (for error reporting)
 */
export class Token {
  constructor(
    public readonly type: TokenType,
    public readonly lexeme: string,
    public readonly literal: unknown,
    public readonly line: number
  ) {}

  /**
   * Returns a string representation of the token.
   * Useful for debugging and testing.
   */
  toString(): string {
    return `${TokenType[this.type]} ${this.lexeme} ${this.literal}`;
  }
}
