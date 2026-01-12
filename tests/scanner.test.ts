import { Scanner } from '../src/scanner/Scanner';
import { TokenType } from '../src/types/TokenType';

describe('Scanner', () => {
  describe('Single-character tokens', () => {
    it('should scan parentheses', () => {
      const scanner = new Scanner('()');
      const tokens = scanner.scanTokens();

      expect(tokens.length).toBe(3); // (, ), EOF
      expect(tokens[0].type).toBe(TokenType.LEFT_PAREN);
      expect(tokens[1].type).toBe(TokenType.RIGHT_PAREN);
      expect(tokens[2].type).toBe(TokenType.EOF);
    });

    it('should scan braces', () => {
      const scanner = new Scanner('{}');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.LEFT_BRACE);
      expect(tokens[1].type).toBe(TokenType.RIGHT_BRACE);
    });

    it('should scan operators', () => {
      const scanner = new Scanner('+-*/');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.PLUS);
      expect(tokens[1].type).toBe(TokenType.MINUS);
      expect(tokens[2].type).toBe(TokenType.STAR);
      expect(tokens[3].type).toBe(TokenType.SLASH);
    });

    it('should scan punctuation', () => {
      const scanner = new Scanner('.,;');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.DOT);
      expect(tokens[1].type).toBe(TokenType.COMMA);
      expect(tokens[2].type).toBe(TokenType.SEMICOLON);
    });
  });

  describe('Two-character tokens', () => {
    it('should scan != and !', () => {
      const scanner = new Scanner('! !=');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.BANG);
      expect(tokens[1].type).toBe(TokenType.BANG_EQUAL);
    });

    it('should scan == and =', () => {
      const scanner = new Scanner('= ==');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.EQUAL);
      expect(tokens[1].type).toBe(TokenType.EQUAL_EQUAL);
    });

    it('should scan <= and <', () => {
      const scanner = new Scanner('< <=');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.LESS);
      expect(tokens[1].type).toBe(TokenType.LESS_EQUAL);
    });

    it('should scan >= and >', () => {
      const scanner = new Scanner('> >=');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.GREATER);
      expect(tokens[1].type).toBe(TokenType.GREATER_EQUAL);
    });
  });

  describe('Number literals', () => {
    it('should scan integers', () => {
      const scanner = new Scanner('123');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.NUMBER);
      expect(tokens[0].literal).toBe(123);
      expect(tokens[0].lexeme).toBe('123');
    });

    it('should scan decimal numbers', () => {
      const scanner = new Scanner('123.456');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.NUMBER);
      expect(tokens[0].literal).toBe(123.456);
    });

    it('should not treat trailing dot as part of number', () => {
      const scanner = new Scanner('123.');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.NUMBER);
      expect(tokens[0].literal).toBe(123);
      expect(tokens[1].type).toBe(TokenType.DOT);
    });
  });

  describe('String literals', () => {
    it('should scan simple strings', () => {
      const scanner = new Scanner('"hello"');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.STRING);
      expect(tokens[0].literal).toBe('hello');
      expect(tokens[0].lexeme).toBe('"hello"');
    });

    it('should scan empty strings', () => {
      const scanner = new Scanner('""');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.STRING);
      expect(tokens[0].literal).toBe('');
    });

    it('should support multiline strings', () => {
      const scanner = new Scanner('"hello\nworld"');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.STRING);
      expect(tokens[0].literal).toBe('hello\nworld');
      expect(tokens[0].line).toBe(2); // Ends on line 2
    });
  });

  describe('Identifiers', () => {
    it('should scan simple identifiers', () => {
      const scanner = new Scanner('foo bar');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[0].lexeme).toBe('foo');
      expect(tokens[1].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[1].lexeme).toBe('bar');
    });

    it('should scan identifiers with underscores', () => {
      const scanner = new Scanner('_foo foo_bar');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[0].lexeme).toBe('_foo');
      expect(tokens[1].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[1].lexeme).toBe('foo_bar');
    });

    it('should scan identifiers with numbers', () => {
      const scanner = new Scanner('foo123');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[0].lexeme).toBe('foo123');
    });
  });

  describe('Keywords', () => {
    it('should recognize all keywords', () => {
      const keywords = [
        'and', 'class', 'else', 'false', 'for', 'fun', 'if',
        'nil', 'or', 'print', 'return', 'super', 'this',
        'true', 'var', 'while',
      ];

      const expectedTypes = [
        TokenType.AND, TokenType.CLASS, TokenType.ELSE, TokenType.FALSE,
        TokenType.FOR, TokenType.FUN, TokenType.IF, TokenType.NIL,
        TokenType.OR, TokenType.PRINT, TokenType.RETURN, TokenType.SUPER,
        TokenType.THIS, TokenType.TRUE, TokenType.VAR, TokenType.WHILE,
      ];

      keywords.forEach((keyword, index) => {
        const scanner = new Scanner(keyword);
        const tokens = scanner.scanTokens();

        expect(tokens[0].type).toBe(expectedTypes[index]);
        expect(tokens[0].lexeme).toBe(keyword);
      });
    });

    it('should distinguish keywords from identifiers', () => {
      const scanner = new Scanner('var variable');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.VAR);
      expect(tokens[1].type).toBe(TokenType.IDENTIFIER);
    });
  });

  describe('Comments', () => {
    it('should ignore single-line comments', () => {
      const scanner = new Scanner('var x = 10; // This is a comment');
      const tokens = scanner.scanTokens();

      // Should only get: var, x, =, 10, ;, EOF
      expect(tokens.length).toBe(6);
      expect(tokens[5].type).toBe(TokenType.EOF);
    });

    it('should handle comments at end of file', () => {
      const scanner = new Scanner('// comment');
      const tokens = scanner.scanTokens();

      expect(tokens.length).toBe(1); // Just EOF
      expect(tokens[0].type).toBe(TokenType.EOF);
    });

    it('should not confuse division with comments', () => {
      const scanner = new Scanner('10 / 5');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.NUMBER);
      expect(tokens[1].type).toBe(TokenType.SLASH);
      expect(tokens[2].type).toBe(TokenType.NUMBER);
    });
  });

  describe('Whitespace', () => {
    it('should ignore spaces', () => {
      const scanner = new Scanner('   123   ');
      const tokens = scanner.scanTokens();

      expect(tokens.length).toBe(2); // NUMBER, EOF
      expect(tokens[0].type).toBe(TokenType.NUMBER);
    });

    it('should ignore tabs and carriage returns', () => {
      const scanner = new Scanner('\t123\r\n456');
      const tokens = scanner.scanTokens();

      expect(tokens.length).toBe(3); // NUMBER, NUMBER, EOF
    });

    it('should track line numbers across newlines', () => {
      const scanner = new Scanner('123\n456\n789');
      const tokens = scanner.scanTokens();

      expect(tokens[0].line).toBe(1);
      expect(tokens[1].line).toBe(2);
      expect(tokens[2].line).toBe(3);
    });
  });

  describe('Complex expressions', () => {
    it('should scan a complete variable declaration', () => {
      const scanner = new Scanner('var x = 10 + 5;');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.VAR);
      expect(tokens[1].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[2].type).toBe(TokenType.EQUAL);
      expect(tokens[3].type).toBe(TokenType.NUMBER);
      expect(tokens[4].type).toBe(TokenType.PLUS);
      expect(tokens[5].type).toBe(TokenType.NUMBER);
      expect(tokens[6].type).toBe(TokenType.SEMICOLON);
    });

    it('should scan a print statement', () => {
      const scanner = new Scanner('print "Hello, World!";');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.PRINT);
      expect(tokens[1].type).toBe(TokenType.STRING);
      expect(tokens[1].literal).toBe('Hello, World!');
      expect(tokens[2].type).toBe(TokenType.SEMICOLON);
    });

    it('should scan a conditional expression', () => {
      const scanner = new Scanner('if (x > 10 and y <= 20)');
      const tokens = scanner.scanTokens();

      expect(tokens[0].type).toBe(TokenType.IF);
      expect(tokens[1].type).toBe(TokenType.LEFT_PAREN);
      expect(tokens[2].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[3].type).toBe(TokenType.GREATER);
      expect(tokens[4].type).toBe(TokenType.NUMBER);
      expect(tokens[5].type).toBe(TokenType.AND);
      expect(tokens[6].type).toBe(TokenType.IDENTIFIER);
      expect(tokens[7].type).toBe(TokenType.LESS_EQUAL);
      expect(tokens[8].type).toBe(TokenType.NUMBER);
      expect(tokens[9].type).toBe(TokenType.RIGHT_PAREN);
    });
  });
});
