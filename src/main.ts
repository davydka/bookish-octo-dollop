#!/usr/bin/env node

import * as fs from 'fs';
import * as readline from 'readline';
import { Scanner } from './scanner/Scanner';

class Lox {
  private static hadError = false;

  static main(args: string[]): void {
    if (args.length > 1) {
      console.log('Usage: lox [script]');
      process.exit(64);
    } else if (args.length === 1) {
      this.runFile(args[0]);
    } else {
      this.runPrompt();
    }
  }

  private static runFile(path: string): void {
    try {
      const source = fs.readFileSync(path, 'utf-8');
      this.run(source);

      if (this.hadError) {
        process.exit(65);
      }
    } catch (error) {
      console.error(`Error reading file: ${error}`);
      process.exit(66);
    }
  }

  private static runPrompt(): void {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: '> ',
    });

    console.log('Lox REPL - Type your code (Ctrl+C to exit)');
    rl.prompt();

    rl.on('line', (line: string) => {
      this.run(line);
      this.hadError = false; // Reset error flag in REPL
      rl.prompt();
    });

    rl.on('close', () => {
      console.log('\nGoodbye!');
      process.exit(0);
    });
  }

  private static run(source: string): void {
    // Scan the source code into tokens
    const scanner = new Scanner(source);
    const tokens = scanner.scanTokens();

    // For now, just print the tokens
    for (const token of tokens) {
      console.log(token.toString());
    }

    // TODO: Add parser and interpreter
  }

  static error(line: number, message: string): void {
    this.report(line, '', message);
  }

  private static report(line: number, where: string, message: string): void {
    console.error(`[line ${line}] Error${where}: ${message}`);
    this.hadError = true;
  }
}

// Run the interpreter
if (require.main === module) {
  Lox.main(process.argv.slice(2));
}

export default Lox;
