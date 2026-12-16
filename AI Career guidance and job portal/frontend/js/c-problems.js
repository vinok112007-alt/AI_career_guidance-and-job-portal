// 100 Embedded & C Language Coding Practice Problems
const cProblems = [
  {
    "id": 1,
    "language": "c",
    "year": 2,
    "title": "Sum of Two Sensor Readings",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read two integer ADC readings from standard input and print their sum.",
    "inputFormat": "Two space-separated integers a and b.",
    "outputFormat": "Print a single integer representing a + b.",
    "constraints": [
      "-100000 <= a, b <= 100000"
    ],
    "sampleInput": "120 380",
    "sampleOutput": "500",
    "explanation": "120 + 380 = 500.",
    "hint": "Use scanf(\"%d %d\", &a, &b) and printf(\"%d\\n\", a + b).",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    // Read two integers and print their sum\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        printf(\"%d\\n\", a + b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "120 380",
        "expected": "500"
      },
      {
        "input": "-15 45",
        "expected": "30"
      },
      {
        "input": "0 0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 2,
    "language": "c",
    "year": 2,
    "title": "Voltage Divider Output",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given input voltage Vin and two resistors R1 and R2 (in ohms), calculate the voltage divider output Vout = Vin * R2 / (R1 + R2).",
    "inputFormat": "Three space-separated numbers: Vin (double), R1 (double), R2 (double).",
    "outputFormat": "Print Vout rounded to 2 decimal places.",
    "constraints": [
      "0 <= Vin <= 100",
      "R1 + R2 > 0"
    ],
    "sampleInput": "5.0 1000 1000",
    "sampleOutput": "2.50",
    "explanation": "With equal resistors R1 = R2 = 1000, Vout is half of 5.0 V, which is 2.50.",
    "hint": "Use double arithmetic and printf(\"%.2f\\n\", vout).",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double vin, r1, r2;\n    // Compute Vout = Vin * R2 / (R1 + R2)\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    double vin, r1, r2;\n    if (scanf(\"%lf %lf %lf\", &vin, &r1, &r2) == 3) {\n        printf(\"%.2f\\n\", vin * r2 / (r1 + r2));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5.0 1000 1000",
        "expected": "2.50"
      },
      {
        "input": "3.3 1000 2000",
        "expected": "2.20"
      },
      {
        "input": "12.0 3000 1000",
        "expected": "3.00"
      }
    ]
  },
  {
    "id": 3,
    "language": "c",
    "year": 2,
    "title": "Ohm's Law Current",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given voltage V (in volts) and resistance R (in ohms), compute the current I = V / R in amperes.",
    "inputFormat": "Two space-separated floating-point numbers V and R.",
    "outputFormat": "Print the current rounded to 2 decimal places.",
    "constraints": [
      "0 <= V <= 1000",
      "0 < R <= 100000"
    ],
    "sampleInput": "3.3 330",
    "sampleOutput": "0.01",
    "explanation": "I = 3.3 / 330 = 0.01 A.",
    "hint": "Read with %lf and print with %.2f.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double v, r;\n    // Compute current I = V / R\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    double v, r;\n    if (scanf(\"%lf %lf\", &v, &r) == 2) {\n        printf(\"%.2f\\n\", v / r);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3.3 330",
        "expected": "0.01"
      },
      {
        "input": "5.0 100",
        "expected": "0.05"
      },
      {
        "input": "12.0 4.0",
        "expected": "3.00"
      }
    ]
  },
  {
    "id": 4,
    "language": "c",
    "year": 2,
    "title": "Celsius to Fahrenheit",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Convert a temperature sensor reading from Celsius to Fahrenheit using F = (C * 9.0 / 5.0) + 32.0.",
    "inputFormat": "A single floating-point number C.",
    "outputFormat": "Print the Fahrenheit temperature rounded to 2 decimal places.",
    "constraints": [
      "-100.0 <= C <= 500.0"
    ],
    "sampleInput": "25.0",
    "sampleOutput": "77.00",
    "explanation": "(25 * 9 / 5) + 32 = 45 + 32 = 77.00.",
    "hint": "Avoid integer division 9 / 5 in C; use 9.0 / 5.0.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double c;\n    // Convert Celsius to Fahrenheit\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    double c;\n    if (scanf(\"%lf\", &c) == 1) {\n        printf(\"%.2f\\n\", (c * 9.0 / 5.0) + 32.0);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "25.0",
        "expected": "77.00"
      },
      {
        "input": "0.0",
        "expected": "32.00"
      },
      {
        "input": "-40.0",
        "expected": "-40.00"
      }
    ]
  },
  {
    "id": 5,
    "language": "c",
    "year": 2,
    "title": "ASCII Value of UART Character",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read a single non-whitespace character received over UART and print its decimal ASCII code.",
    "inputFormat": "A single printable ASCII character.",
    "outputFormat": "Print its integer ASCII code.",
    "constraints": [
      "Character is in standard printable ASCII range 33..126."
    ],
    "sampleInput": "A",
    "sampleOutput": "65",
    "explanation": "The ASCII value of 'A' is 65.",
    "hint": "Use scanf(\" %c\", &ch) and print (int)ch with %d.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    // Read character and print ASCII code\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    char ch;\n    if (scanf(\" %c\", &ch) == 1) {\n        printf(\"%d\\n\", (unsigned char)ch);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "A",
        "expected": "65"
      },
      {
        "input": "0",
        "expected": "48"
      },
      {
        "input": "z",
        "expected": "122"
      }
    ]
  },
  {
    "id": 6,
    "language": "c",
    "year": 2,
    "title": "Swap Two Register Values",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read two integer register values a and b, swap them, and print them separated by a space.",
    "inputFormat": "Two space-separated integers a and b.",
    "outputFormat": "Print b followed by a separated by a space.",
    "constraints": [
      "-1000000 <= a, b <= 1000000"
    ],
    "sampleInput": "10 25",
    "sampleOutput": "25 10",
    "explanation": "After swapping 10 and 25, the output is 25 10.",
    "hint": "Use a temporary int variable temp to swap a and b.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    // Read, swap, and print\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        int temp = a;\n        a = b;\n        b = temp;\n        printf(\"%d %d\\n\", a, b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "10 25",
        "expected": "25 10"
      },
      {
        "input": "-5 8",
        "expected": "8 -5"
      },
      {
        "input": "42 42",
        "expected": "42 42"
      }
    ]
  },
  {
    "id": 7,
    "language": "c",
    "year": 2,
    "title": "Quotient and Remainder",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given two positive integers dividend and divisor, print the integer quotient and remainder separated by a space.",
    "inputFormat": "Two space-separated integers dividend and divisor.",
    "outputFormat": "Print quotient and remainder separated by a space.",
    "constraints": [
      "0 <= dividend <= 1000000",
      "1 <= divisor <= 1000000"
    ],
    "sampleInput": "29 5",
    "sampleOutput": "5 4",
    "explanation": "29 / 5 = 5 and 29 % 5 = 4.",
    "hint": "Use the / and % operators.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    // Print quotient and remainder\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        printf(\"%d %d\\n\", a / b, a % b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "29 5",
        "expected": "5 4"
      },
      {
        "input": "100 10",
        "expected": "10 0"
      },
      {
        "input": "7 9",
        "expected": "0 7"
      }
    ]
  },
  {
    "id": 8,
    "language": "c",
    "year": 2,
    "title": "10-Bit ADC Raw to Voltage",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Convert a 10-bit ADC count (0 to 1023) to voltage using V = raw * Vref / 1023.0.",
    "inputFormat": "An integer raw followed by a floating-point Vref.",
    "outputFormat": "Print the voltage rounded to 3 decimal places.",
    "constraints": [
      "0 <= raw <= 1023",
      "0 < Vref <= 10.0"
    ],
    "sampleInput": "512 3.3",
    "sampleOutput": "1.652",
    "explanation": "512 * 3.3 / 1023.0 = 1.65161..., which rounds to 1.652.",
    "hint": "Multiply raw as double by vref and divide by 1023.0; print with %.3f.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int raw;\n    double vref;\n    // Convert raw ADC reading to voltage\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int raw;\n    double vref;\n    if (scanf(\"%d %lf\", &raw, &vref) == 2) {\n        printf(\"%.3f\\n\", (raw * vref) / 1023.0);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "512 3.3",
        "expected": "1.652"
      },
      {
        "input": "1023 5.0",
        "expected": "5.000"
      },
      {
        "input": "0 3.3",
        "expected": "0.000"
      }
    ]
  },
  {
    "id": 9,
    "language": "c",
    "year": 2,
    "title": "Time to Milliseconds",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given hours, minutes, and seconds, calculate the total duration in milliseconds for an RTOS timer.",
    "inputFormat": "Three space-separated non-negative integers: hours, minutes, seconds.",
    "outputFormat": "Print the total milliseconds as a 64-bit integer.",
    "constraints": [
      "0 <= hours <= 100",
      "0 <= minutes, seconds <= 59"
    ],
    "sampleInput": "0 2 15",
    "sampleOutput": "135000",
    "explanation": "(2 * 60 + 15) * 1000 = 135000 ms.",
    "hint": "Use long long to avoid overflow when hours are large.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long h, m, s;\n    // Convert to total milliseconds\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long h, m, s;\n    if (scanf(\"%lld %lld %lld\", &h, &m, &s) == 3) {\n        long long ms = ((h * 3600LL) + (m * 60LL) + s) * 1000LL;\n        printf(\"%lld\\n\", ms);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "0 2 15",
        "expected": "135000"
      },
      {
        "input": "1 0 0",
        "expected": "3600000"
      },
      {
        "input": "0 0 0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 10,
    "language": "c",
    "year": 2,
    "title": "DC Power Dissipation",
    "category": "C Basics & I/O",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given voltage V (volts) and current I (amperes), compute the electrical power P = V * I in watts.",
    "inputFormat": "Two floating-point numbers V and I.",
    "outputFormat": "Print P rounded to 2 decimal places.",
    "constraints": [
      "0 <= V, I <= 1000"
    ],
    "sampleInput": "12.0 0.75",
    "sampleOutput": "9.00",
    "explanation": "12.0 * 0.75 = 9.00 W.",
    "hint": "Multiply V and I as double values and print with %.2f.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    double v, i;\n    // Print P = V * I\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    double v, i;\n    if (scanf(\"%lf %lf\", &v, &i) == 2) {\n        printf(\"%.2f\\n\", v * i);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12.0 0.75",
        "expected": "9.00"
      },
      {
        "input": "5.0 0.20",
        "expected": "1.00"
      },
      {
        "input": "3.3 1.50",
        "expected": "4.95"
      }
    ]
  },
  {
    "id": 11,
    "language": "c",
    "year": 2,
    "title": "Even or Odd Packet ID",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given an integer packet ID, print EVEN if it is divisible by 2, otherwise print ODD.",
    "inputFormat": "A single integer n.",
    "outputFormat": "Print EVEN or ODD.",
    "constraints": [
      "-1000000 <= n <= 1000000"
    ],
    "sampleInput": "42",
    "sampleOutput": "EVEN",
    "explanation": "42 % 2 == 0, so it is EVEN.",
    "hint": "Check (n % 2 == 0) or (n & 1) == 0.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    // Print EVEN or ODD\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) {\n        printf(\"%s\\n\", (n % 2 == 0) ? \"EVEN\" : \"ODD\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "42",
        "expected": "EVEN"
      },
      {
        "input": "17",
        "expected": "ODD"
      },
      {
        "input": "-3",
        "expected": "ODD"
      }
    ]
  },
  {
    "id": 12,
    "language": "c",
    "year": 2,
    "title": "Maximum of Three Readings",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read three integer sensor readings and print the largest one.",
    "inputFormat": "Three space-separated integers a, b, c.",
    "outputFormat": "Print the maximum integer.",
    "constraints": [
      "-1000000 <= a, b, c <= 1000000"
    ],
    "sampleInput": "14 29 21",
    "sampleOutput": "29",
    "explanation": "29 is the largest among 14, 29, and 21.",
    "hint": "Initialize max = a, then compare with b and c.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    // Find and print the maximum\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    if (scanf(\"%d %d %d\", &a, &b, &c) == 3) {\n        int m = a;\n        if (b > m) m = b;\n        if (c > m) m = c;\n        printf(\"%d\\n\", m);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "14 29 21",
        "expected": "29"
      },
      {
        "input": "-10 -5 -20",
        "expected": "-5"
      },
      {
        "input": "7 7 7",
        "expected": "7"
      }
    ]
  },
  {
    "id": 13,
    "language": "c",
    "year": 2,
    "title": "RTC Leap Year Check",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "A Real-Time Clock (RTC) calendar needs to check whether a year is a leap year. Print LEAP if it is a leap year, otherwise print COMMON.",
    "inputFormat": "A single integer year.",
    "outputFormat": "Print LEAP or COMMON.",
    "constraints": [
      "1 <= year <= 9999"
    ],
    "sampleInput": "2024",
    "sampleOutput": "LEAP",
    "explanation": "2024 is divisible by 4 and not by 100, so it is a leap year.",
    "hint": "A year is leap if (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0).",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int y;\n    // Print LEAP or COMMON\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int y;\n    if (scanf(\"%d\", &y) == 1) {\n        int leap = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);\n        printf(\"%s\\n\", leap ? \"LEAP\" : \"COMMON\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "2024",
        "expected": "LEAP"
      },
      {
        "input": "1900",
        "expected": "COMMON"
      },
      {
        "input": "2000",
        "expected": "LEAP"
      }
    ]
  },
  {
    "id": 14,
    "language": "c",
    "year": 2,
    "title": "Vowel or Consonant Classifier",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read a single character. Print VOWEL if it is an English vowel (a, e, i, o, u, uppercase or lowercase), CONSONANT if it is another alphabet letter, or OTHER otherwise.",
    "inputFormat": "A single non-whitespace character.",
    "outputFormat": "Print VOWEL, CONSONANT, or OTHER.",
    "constraints": [
      "Input is a single printable ASCII character."
    ],
    "sampleInput": "E",
    "sampleOutput": "VOWEL",
    "explanation": "'E' is an uppercase vowel.",
    "hint": "Convert to lowercase using tolower((unsigned char)ch) or check ranges.",
    "starterCode": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char ch;\n    // Classify character\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char ch;\n    if (scanf(\" %c\", &ch) == 1) {\n        char lc = (char)tolower((unsigned char)ch);\n        if (lc >= 'a' && lc <= 'z') {\n            if (lc == 'a' || lc == 'e' || lc == 'i' || lc == 'o' || lc == 'u')\n                printf(\"VOWEL\\n\");\n            else\n                printf(\"CONSONANT\\n\");\n        } else {\n            printf(\"OTHER\\n\");\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "E",
        "expected": "VOWEL"
      },
      {
        "input": "k",
        "expected": "CONSONANT"
      },
      {
        "input": "9",
        "expected": "OTHER"
      }
    ]
  },
  {
    "id": 15,
    "language": "c",
    "year": 2,
    "title": "MCU Temperature Alarm",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given MCU temperature in Celsius: print NORMAL if temp < 40, WARNING if 40 <= temp < 80, and CRITICAL if temp >= 80.",
    "inputFormat": "A single integer temp.",
    "outputFormat": "Print NORMAL, WARNING, or CRITICAL.",
    "constraints": [
      "-50 <= temp <= 200"
    ],
    "sampleInput": "65",
    "sampleOutput": "WARNING",
    "explanation": "65 is between 40 and 79 inclusive, so it triggers WARNING.",
    "hint": "Use an if / else if / else ladder.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int temp;\n    // Print alarm state\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int temp;\n    if (scanf(\"%d\", &temp) == 1) {\n        if (temp < 40) printf(\"NORMAL\\n\");\n        else if (temp < 80) printf(\"WARNING\\n\");\n        else printf(\"CRITICAL\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "65",
        "expected": "WARNING"
      },
      {
        "input": "39",
        "expected": "NORMAL"
      },
      {
        "input": "80",
        "expected": "CRITICAL"
      }
    ]
  },
  {
    "id": 16,
    "language": "c",
    "year": 2,
    "title": "Battery Charge Band",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Classify battery percentage (0 to 100): < 15 -> CRITICAL, 15..39 -> LOW, 40..79 -> MEDIUM, >= 80 -> HIGH.",
    "inputFormat": "A single integer pct (0 <= pct <= 100).",
    "outputFormat": "Print CRITICAL, LOW, MEDIUM, or HIGH.",
    "constraints": [
      "0 <= pct <= 100"
    ],
    "sampleInput": "12",
    "sampleOutput": "CRITICAL",
    "explanation": "12% is below 15%, so the band is CRITICAL.",
    "hint": "Check thresholds in ascending order.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int pct;\n    // Classify battery charge level\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int pct;\n    if (scanf(\"%d\", &pct) == 1) {\n        if (pct < 15) printf(\"CRITICAL\\n\");\n        else if (pct < 40) printf(\"LOW\\n\");\n        else if (pct < 80) printf(\"MEDIUM\\n\");\n        else printf(\"HIGH\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12",
        "expected": "CRITICAL"
      },
      {
        "input": "40",
        "expected": "MEDIUM"
      },
      {
        "input": "95",
        "expected": "HIGH"
      }
    ]
  },
  {
    "id": 17,
    "language": "c",
    "year": 2,
    "title": "Valid Triangle Sides",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given three positive integers a, b, and c representing side lengths, print VALID if they can form a non-degenerate triangle, otherwise print INVALID.",
    "inputFormat": "Three space-separated positive integers a, b, c.",
    "outputFormat": "Print VALID or INVALID.",
    "constraints": [
      "1 <= a, b, c <= 100000"
    ],
    "sampleInput": "3 4 5",
    "sampleOutput": "VALID",
    "explanation": "3 + 4 > 5, 3 + 5 > 4, and 4 + 5 > 3.",
    "hint": "Check (a + b > c) && (a + c > b) && (b + c > a) using long long to prevent overflow.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long a, b, c;\n    // Check triangle inequality\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long a, b, c;\n    if (scanf(\"%lld %lld %lld\", &a, &b, &c) == 3) {\n        if (a + b > c && a + c > b && b + c > a) printf(\"VALID\\n\");\n        else printf(\"INVALID\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 4 5",
        "expected": "VALID"
      },
      {
        "input": "1 2 3",
        "expected": "INVALID"
      },
      {
        "input": "10 2 5",
        "expected": "INVALID"
      }
    ]
  },
  {
    "id": 18,
    "language": "c",
    "year": 2,
    "title": "Switch Command Calculator",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Evaluate an integer expression 'a op b' where op is one of +, -, *, or /. For division by zero, print ERROR.",
    "inputFormat": "Integer a, operator character op, integer b separated by spaces.",
    "outputFormat": "Print the integer result or ERROR.",
    "constraints": [
      "-100000 <= a, b <= 100000"
    ],
    "sampleInput": "15 * 4",
    "sampleOutput": "60",
    "explanation": "15 * 4 = 60.",
    "hint": "Use switch (op) and handle b == 0 in case '/'.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    char op;\n    // Evaluate expression using switch\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    char op;\n    if (scanf(\"%lld %c %lld\", &a, &op, &b) == 3) {\n        switch (op) {\n            case '+': printf(\"%lld\\n\", a + b); break;\n            case '-': printf(\"%lld\\n\", a - b); break;\n            case '*': printf(\"%lld\\n\", a * b); break;\n            case '/':\n                if (b == 0) printf(\"ERROR\\n\");\n                else printf(\"%lld\\n\", a / b);\n                break;\n            default: printf(\"ERROR\\n\");\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "15 * 4",
        "expected": "60"
      },
      {
        "input": "10 / 0",
        "expected": "ERROR"
      },
      {
        "input": "25 - 9",
        "expected": "16"
      }
    ]
  },
  {
    "id": 19,
    "language": "c",
    "year": 2,
    "title": "3.3V Rail Tolerance Check",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "A 3.3 V MCU power rail is healthy if the measured voltage in millivolts is within +/- 5% (3135 mV to 3465 mV inclusive). Print OK if in range, otherwise FAULT.",
    "inputFormat": "A single integer mv (millivolts).",
    "outputFormat": "Print OK or FAULT.",
    "constraints": [
      "0 <= mv <= 10000"
    ],
    "sampleInput": "3310",
    "sampleOutput": "OK",
    "explanation": "3310 mV lies within [3135, 3465].",
    "hint": "Check mv >= 3135 && mv <= 3465.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int mv;\n    // Check 3135 <= mv <= 3465\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int mv;\n    if (scanf(\"%d\", &mv) == 1) {\n        printf(\"%s\\n\", (mv >= 3135 && mv <= 3465) ? \"OK\" : \"FAULT\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3310",
        "expected": "OK"
      },
      {
        "input": "3135",
        "expected": "OK"
      },
      {
        "input": "2950",
        "expected": "FAULT"
      }
    ]
  },
  {
    "id": 20,
    "language": "c",
    "year": 2,
    "title": "PWM Duty Cycle Clamp",
    "category": "Conditionals & Control Flow",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Clamp an integer PWM duty cycle value so values below 0 become 0, values above 100 become 100, and values inside [0, 100] remain unchanged.",
    "inputFormat": "A single integer duty.",
    "outputFormat": "Print the clamped duty cycle.",
    "constraints": [
      "-10000 <= duty <= 10000"
    ],
    "sampleInput": "135",
    "sampleOutput": "100",
    "explanation": "135 exceeds 100, so it is clamped to 100.",
    "hint": "If duty < 0 set duty = 0; else if duty > 100 set duty = 100.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int duty;\n    // Clamp duty cycle to [0, 100]\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int duty;\n    if (scanf(\"%d\", &duty) == 1) {\n        if (duty < 0) duty = 0;\n        else if (duty > 100) duty = 100;\n        printf(\"%d\\n\", duty);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "135",
        "expected": "100"
      },
      {
        "input": "-12",
        "expected": "0"
      },
      {
        "input": "48",
        "expected": "48"
      }
    ]
  },
  {
    "id": 21,
    "language": "c",
    "year": 2,
    "title": "Factorial of N",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Compute N! (factorial of N) for a non-negative integer N using a loop.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print N! as a 64-bit integer.",
    "constraints": [
      "0 <= N <= 20"
    ],
    "sampleInput": "5",
    "sampleOutput": "120",
    "explanation": "5! = 5 * 4 * 3 * 2 * 1 = 120.",
    "hint": "Use unsigned long long or long long initialized to 1.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    // Compute factorial using a loop\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) {\n        long long fact = 1;\n        for (int i = 2; i <= n; i++) fact *= i;\n        printf(\"%lld\\n\", fact);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5",
        "expected": "120"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "10",
        "expected": "3628800"
      }
    ]
  },
  {
    "id": 22,
    "language": "c",
    "year": 2,
    "title": "Nth Fibonacci Number",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given N, print the Nth Fibonacci number where F(0) = 0 and F(1) = 1.",
    "inputFormat": "A single non-negative integer N.",
    "outputFormat": "Print F(N).",
    "constraints": [
      "0 <= N <= 50"
    ],
    "sampleInput": "7",
    "sampleOutput": "13",
    "explanation": "Sequence: 0, 1, 1, 2, 3, 5, 8, 13.",
    "hint": "Iterate with two variables a = 0 and b = 1 using long long.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    // Compute F(n)\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) {\n        if (n == 0) { printf(\"0\\n\"); return 0; }\n        long long a = 0, b = 1;\n        for (int i = 2; i <= n; i++) {\n            long long next = a + b;\n            a = b;\n            b = next;\n        }\n        printf(\"%lld\\n\", b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "7",
        "expected": "13"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "12",
        "expected": "144"
      }
    ]
  },
  {
    "id": 23,
    "language": "c",
    "year": 2,
    "title": "Prime Number Check",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Determine whether a given integer N is a prime number. Print PRIME or NOT PRIME.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print PRIME or NOT PRIME.",
    "constraints": [
      "0 <= N <= 100000000"
    ],
    "sampleInput": "29",
    "sampleOutput": "PRIME",
    "explanation": "29 has no divisors other than 1 and 29.",
    "hint": "Check divisors i from 2 up to i * i <= N.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    // Check primality\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        int prime = (n >= 2);\n        for (long long i = 2; i * i <= n && prime; i++) {\n            if (n % i == 0) prime = 0;\n        }\n        printf(\"%s\\n\", prime ? \"PRIME\" : \"NOT PRIME\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "29",
        "expected": "PRIME"
      },
      {
        "input": "1",
        "expected": "NOT PRIME"
      },
      {
        "input": "100",
        "expected": "NOT PRIME"
      }
    ]
  },
  {
    "id": 24,
    "language": "c",
    "year": 2,
    "title": "GCD of Two Clock Periods",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Compute the Greatest Common Divisor (GCD) of two positive integers a and b using the Euclidean algorithm.",
    "inputFormat": "Two space-separated positive integers a and b.",
    "outputFormat": "Print their GCD.",
    "constraints": [
      "1 <= a, b <= 1000000000"
    ],
    "sampleInput": "48 18",
    "sampleOutput": "6",
    "explanation": "6 is the largest integer dividing both 48 and 18.",
    "hint": "Repeat a, b = b, a % b while b != 0.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    // Compute GCD\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld %lld\", &a, &b) == 2) {\n        while (b != 0) {\n            long long t = a % b;\n            a = b;\n            b = t;\n        }\n        printf(\"%lld\\n\", a);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "48 18",
        "expected": "6"
      },
      {
        "input": "17 13",
        "expected": "1"
      },
      {
        "input": "100 25",
        "expected": "25"
      }
    ]
  },
  {
    "id": 25,
    "language": "c",
    "year": 2,
    "title": "LCM of Two Task Intervals",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Two periodic firmware tasks run every a ms and b ms. Find the Least Common Multiple (LCM) when they next align.",
    "inputFormat": "Two space-separated positive integers a and b.",
    "outputFormat": "Print their LCM.",
    "constraints": [
      "1 <= a, b <= 1000000"
    ],
    "sampleInput": "12 20",
    "sampleOutput": "60",
    "explanation": "GCD(12, 20) = 4, so LCM = (12 / 4) * 20 = 60.",
    "hint": "Compute (a / gcd(a, b)) * b to avoid intermediate overflow.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    // Compute LCM\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld %lld\", &a, &b) == 2) {\n        long long x = a, y = b;\n        while (y != 0) {\n            long long t = x % y;\n            x = y;\n            y = t;\n        }\n        printf(\"%lld\\n\", (a / x) * b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12 20",
        "expected": "60"
      },
      {
        "input": "7 5",
        "expected": "35"
      },
      {
        "input": "15 30",
        "expected": "30"
      }
    ]
  },
  {
    "id": 26,
    "language": "c",
    "year": 2,
    "title": "Reverse an Integer",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Reverse the digits of a given integer N, preserving its sign and dropping leading zeros.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print the reversed integer.",
    "constraints": [
      "-1000000000 <= N <= 1000000000"
    ],
    "sampleInput": "-1230",
    "sampleOutput": "-321",
    "explanation": "Reversing 1230 gives 321, and preserving the negative sign gives -321.",
    "hint": "Extract sign, work with positive magnitude, accumulate rev = rev * 10 + n % 10.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    // Reverse digits of n\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        long long sign = (n < 0) ? -1 : 1;\n        if (n < 0) n = -n;\n        long long rev = 0;\n        while (n > 0) {\n            rev = rev * 10 + (n % 10);\n            n /= 10;\n        }\n        printf(\"%lld\\n\", sign * rev);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "-1230",
        "expected": "-321"
      },
      {
        "input": "54321",
        "expected": "12345"
      },
      {
        "input": "0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 27,
    "language": "c",
    "year": 2,
    "title": "Palindrome Number Check",
    "category": "Loops & Number Systems",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Check whether a non-negative integer N reads the same forwards and backwards. Print PALINDROME or NOT PALINDROME.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print PALINDROME or NOT PALINDROME.",
    "constraints": [
      "0 <= N <= 1000000000"
    ],
    "sampleInput": "12321",
    "sampleOutput": "PALINDROME",
    "explanation": "Reversing 12321 yields 12321.",
    "hint": "Reverse a copy of N and compare with original N.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    // Check if n is a palindrome\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        long long orig = n, rev = 0;\n        while (n > 0) {\n            rev = rev * 10 + (n % 10);\n            n /= 10;\n        }\n        printf(\"%s\\n\", (orig == rev) ? \"PALINDROME\" : \"NOT PALINDROME\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12321",
        "expected": "PALINDROME"
      },
      {
        "input": "1234",
        "expected": "NOT PALINDROME"
      },
      {
        "input": "0",
        "expected": "PALINDROME"
      }
    ]
  },
  {
    "id": 28,
    "language": "c",
    "year": 2,
    "title": "Armstrong Number Check",
    "category": "Loops & Number Systems",
    "difficulty": "Medium",
    "xp": 50,
    "description": "An n-digit number is an Armstrong number if the sum of its digits each raised to the power n equals the number itself. Print ARMSTRONG or NOT ARMSTRONG.",
    "inputFormat": "A single non-negative integer N.",
    "outputFormat": "Print ARMSTRONG or NOT ARMSTRONG.",
    "constraints": [
      "0 <= N <= 10000000"
    ],
    "sampleInput": "153",
    "sampleOutput": "ARMSTRONG",
    "explanation": "1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.",
    "hint": "Count digits d first, then sum integer powers digit^d using a helper loop.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    // Check Armstrong number\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        if (n == 0) { printf(\"ARMSTRONG\\n\"); return 0; }\n        int digits = 0;\n        for (long long t = n; t > 0; t /= 10) digits++;\n        long long sum = 0;\n        for (long long t = n; t > 0; t /= 10) {\n            long long d = t % 10, p = 1;\n            for (int i = 0; i < digits; i++) p *= d;\n            sum += p;\n        }\n        printf(\"%s\\n\", (sum == n) ? \"ARMSTRONG\" : \"NOT ARMSTRONG\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "153",
        "expected": "ARMSTRONG"
      },
      {
        "input": "9474",
        "expected": "ARMSTRONG"
      },
      {
        "input": "123",
        "expected": "NOT ARMSTRONG"
      }
    ]
  },
  {
    "id": 29,
    "language": "c",
    "year": 2,
    "title": "Binary String to Decimal",
    "category": "Loops & Number Systems",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Convert an unsigned binary string (up to 31 bits) into its decimal integer value.",
    "inputFormat": "A string consisting only of '0' and '1'.",
    "outputFormat": "Print the decimal value.",
    "constraints": [
      "1 <= length <= 31"
    ],
    "sampleInput": "10110",
    "sampleOutput": "22",
    "explanation": "1*16 + 0*8 + 1*4 + 1*2 + 0*1 = 22.",
    "hint": "Initialize val = 0; for each bit char c, do val = (val << 1) | (c - '0').",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char bin[40];\n    // Convert binary string to decimal\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    char bin[40];\n    if (scanf(\"%39s\", bin) == 1) {\n        unsigned long long val = 0;\n        for (int i = 0; bin[i] != '\\0'; i++) {\n            val = (val << 1) | (unsigned long long)(bin[i] - '0');\n        }\n        printf(\"%llu\\n\", val);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "10110",
        "expected": "22"
      },
      {
        "input": "11111111",
        "expected": "255"
      },
      {
        "input": "0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 30,
    "language": "c",
    "year": 2,
    "title": "Decimal to Binary Representation",
    "category": "Loops & Number Systems",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Convert a non-negative 32-bit unsigned integer into its binary representation without leading zeros (0 prints as 0).",
    "inputFormat": "A single unsigned integer N.",
    "outputFormat": "Print the binary string.",
    "constraints": [
      "0 <= N <= 4294967295"
    ],
    "sampleInput": "45",
    "sampleOutput": "101101",
    "explanation": "45 = 32 + 8 + 4 + 1 = 101101 in binary.",
    "hint": "Collect bits (n & 1) in a char array and print in reverse order.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    unsigned int n;\n    // Print binary without leading zeros\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    unsigned int n;\n    if (scanf(\"%u\", &n) == 1) {\n        if (n == 0) { printf(\"0\\n\"); return 0; }\n        char bits[33];\n        int len = 0;\n        while (n > 0) {\n            bits[len++] = (char)('0' + (n & 1u));\n            n >>= 1;\n        }\n        for (int i = len - 1; i >= 0; i--) putchar(bits[i]);\n        putchar('\\n');\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "45",
        "expected": "101101"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "255",
        "expected": "11111111"
      }
    ]
  },
  {
    "id": 31,
    "language": "c",
    "year": 2,
    "title": "Integer Power Function",
    "category": "Functions & Recursion",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Write a function power(base, exp) that computes base raised to the non-negative integer exp.",
    "inputFormat": "Two space-separated integers base and exp.",
    "outputFormat": "Print base^exp as a 64-bit integer.",
    "constraints": [
      "-20 <= base <= 20",
      "0 <= exp <= 15"
    ],
    "sampleInput": "2 10",
    "sampleOutput": "1024",
    "explanation": "2^10 = 1024.",
    "hint": "Implement long long power(long long base, int exp) using binary exponentiation or a loop.",
    "starterCode": "#include <stdio.h>\n\nlong long power(long long base, int exp) {\n    // Implement power\n    return 1;\n}\n\nint main(void) {\n    long long base;\n    int exp;\n    if (scanf(\"%lld %d\", &base, &exp) == 2) {\n        printf(\"%lld\\n\", power(base, exp));\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long power(long long base, int exp) {\n    long long res = 1;\n    while (exp > 0) {\n        if (exp & 1) res *= base;\n        base *= base;\n        exp >>= 1;\n    }\n    return res;\n}\n\nint main(void) {\n    long long base;\n    int exp;\n    if (scanf(\"%lld %d\", &base, &exp) == 2) {\n        printf(\"%lld\\n\", power(base, exp));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "2 10",
        "expected": "1024"
      },
      {
        "input": "5 0",
        "expected": "1"
      },
      {
        "input": "-3 3",
        "expected": "-27"
      }
    ]
  },
  {
    "id": 32,
    "language": "c",
    "year": 2,
    "title": "Recursive Sum of Digits",
    "category": "Functions & Recursion",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Write a recursive C function sum_digits(n) that returns the sum of decimal digits of a non-negative integer N.",
    "inputFormat": "A single non-negative integer N.",
    "outputFormat": "Print the sum of its digits.",
    "constraints": [
      "0 <= N <= 1000000000"
    ],
    "sampleInput": "4829",
    "sampleOutput": "23",
    "explanation": "4 + 8 + 2 + 9 = 23.",
    "hint": "Base case: if (n == 0) return 0; otherwise return (n % 10) + sum_digits(n / 10).",
    "starterCode": "#include <stdio.h>\n\nint sum_digits(long long n) {\n    // Write recursive function\n    return 0;\n}\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        printf(\"%d\\n\", sum_digits(n));\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint sum_digits(long long n) {\n    if (n == 0) return 0;\n    return (int)(n % 10) + sum_digits(n / 10);\n}\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) {\n        printf(\"%d\\n\", sum_digits(n));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4829",
        "expected": "23"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "999",
        "expected": "27"
      }
    ]
  },
  {
    "id": 33,
    "language": "c",
    "year": 2,
    "title": "Recursive Factorial",
    "category": "Functions & Recursion",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Implement a recursive function fact(n) to compute N! for 0 <= N <= 20.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print N!.",
    "constraints": [
      "0 <= N <= 20"
    ],
    "sampleInput": "6",
    "sampleOutput": "720",
    "explanation": "6 * 5 * 4 * 3 * 2 * 1 = 720.",
    "hint": "Base case: n <= 1 returns 1; else n * fact(n - 1).",
    "starterCode": "#include <stdio.h>\n\nlong long fact(int n) {\n    // Write recursive factorial\n    return 1;\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) printf(\"%lld\\n\", fact(n));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long fact(int n) {\n    if (n <= 1) return 1;\n    return (long long)n * fact(n - 1);\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) printf(\"%lld\\n\", fact(n));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6",
        "expected": "720"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "12",
        "expected": "479001600"
      }
    ]
  },
  {
    "id": 34,
    "language": "c",
    "year": 2,
    "title": "Recursive GCD",
    "category": "Functions & Recursion",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Write a recursive function gcd(a, b) to compute the greatest common divisor of two non-negative integers.",
    "inputFormat": "Two space-separated integers a and b.",
    "outputFormat": "Print gcd(a, b).",
    "constraints": [
      "1 <= a, b <= 1000000000"
    ],
    "sampleInput": "56 98",
    "sampleOutput": "14",
    "explanation": "gcd(56, 98) = gcd(98, 56) = gcd(56, 42) = gcd(42, 14) = gcd(14, 0) = 14.",
    "hint": "If b == 0 return a; else return gcd(b, a % b).",
    "starterCode": "#include <stdio.h>\n\nlong long gcd(long long a, long long b) {\n    // Recursive GCD\n    return a;\n}\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld %lld\", &a, &b) == 2) printf(\"%lld\\n\", gcd(a, b));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long gcd(long long a, long long b) {\n    return (b == 0) ? a : gcd(b, a % b);\n}\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld %lld\", &a, &b) == 2) printf(\"%lld\\n\", gcd(a, b));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "56 98",
        "expected": "14"
      },
      {
        "input": "81 27",
        "expected": "27"
      },
      {
        "input": "19 23",
        "expected": "1"
      }
    ]
  },
  {
    "id": 35,
    "language": "c",
    "year": 2,
    "title": "Combinations (nCr)",
    "category": "Functions & Recursion",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Compute the binomial coefficient C(n, r) = n! / (r! * (n - r)!) without overflowing 64-bit integers for n <= 30.",
    "inputFormat": "Two space-separated integers n and r.",
    "outputFormat": "Print C(n, r).",
    "constraints": [
      "0 <= r <= n <= 30"
    ],
    "sampleInput": "5 2",
    "sampleOutput": "10",
    "explanation": "5! / (2! * 3!) = 10.",
    "hint": "Use multiplicative formula: res = res * (n - r + i) / i for i = 1..min(r, n-r).",
    "starterCode": "#include <stdio.h>\n\nlong long ncr(int n, int r) {\n    // Compute C(n, r)\n    return 0;\n}\n\nint main(void) {\n    int n, r;\n    if (scanf(\"%d %d\", &n, &r) == 2) printf(\"%lld\\n\", ncr(n, r));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long ncr(int n, int r) {\n    if (r > n - r) r = n - r;\n    long long res = 1;\n    for (int i = 1; i <= r; i++) {\n        res = res * (n - r + i) / i;\n    }\n    return res;\n}\n\nint main(void) {\n    int n, r;\n    if (scanf(\"%d %d\", &n, &r) == 2) printf(\"%lld\\n\", ncr(n, r));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5 2",
        "expected": "10"
      },
      {
        "input": "10 0",
        "expected": "1"
      },
      {
        "input": "20 10",
        "expected": "184756"
      }
    ]
  },
  {
    "id": 36,
    "language": "c",
    "year": 2,
    "title": "Linear Range Map Function",
    "category": "Functions & Recursion",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Implement an embedded map_range(x, in_min, in_max, out_min, out_max) function using integer arithmetic: (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min.",
    "inputFormat": "Five space-separated integers: x, in_min, in_max, out_min, out_max.",
    "outputFormat": "Print the mapped integer value.",
    "constraints": [
      "in_min < in_max",
      "All values fit in 32-bit integers."
    ],
    "sampleInput": "512 0 1023 0 255",
    "sampleOutput": "127",
    "explanation": "(512 * 255) / 1023 = 130560 / 1023 = 127 using integer division.",
    "hint": "Use long long for the intermediate product before dividing.",
    "starterCode": "#include <stdio.h>\n\nlong long map_range(long long x, long long in_min, long long in_max, long long out_min, long long out_max) {\n    // Map x from [in_min, in_max] to [out_min, out_max]\n    return 0;\n}\n\nint main(void) {\n    long long x, a, b, c, d;\n    if (scanf(\"%lld %lld %lld %lld %lld\", &x, &a, &b, &c, &d) == 5) {\n        printf(\"%lld\\n\", map_range(x, a, b, c, d));\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long map_range(long long x, long long in_min, long long in_max, long long out_min, long long out_max) {\n    return (x - in_min) * (out_max - out_min) / (in_max - in_min) + out_min;\n}\n\nint main(void) {\n    long long x, a, b, c, d;\n    if (scanf(\"%lld %lld %lld %lld %lld\", &x, &a, &b, &c, &d) == 5) {\n        printf(\"%lld\\n\", map_range(x, a, b, c, d));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "512 0 1023 0 255",
        "expected": "127"
      },
      {
        "input": "1023 0 1023 0 100",
        "expected": "100"
      },
      {
        "input": "50 0 100 1000 2000",
        "expected": "1500"
      }
    ]
  },
  {
    "id": 37,
    "language": "c",
    "year": 2,
    "title": "Recursive Digit Counter",
    "category": "Functions & Recursion",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Write a recursive function count_digits(n) that counts how many decimal digits are in a non-negative integer N (for N = 0, the count is 1).",
    "inputFormat": "A single non-negative integer N.",
    "outputFormat": "Print the number of digits.",
    "constraints": [
      "0 <= N <= 1000000000000"
    ],
    "sampleInput": "90705",
    "sampleOutput": "5",
    "explanation": "90705 has 5 digits.",
    "hint": "Base case: if (n < 10) return 1; else return 1 + count_digits(n / 10).",
    "starterCode": "#include <stdio.h>\n\nint count_digits(long long n) {\n    // Recursive digit count\n    return 1;\n}\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) printf(\"%d\\n\", count_digits(n));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint count_digits(long long n) {\n    if (n < 10) return 1;\n    return 1 + count_digits(n / 10);\n}\n\nint main(void) {\n    long long n;\n    if (scanf(\"%lld\", &n) == 1) printf(\"%d\\n\", count_digits(n));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "90705",
        "expected": "5"
      },
      {
        "input": "0",
        "expected": "1"
      },
      {
        "input": "1000000",
        "expected": "7"
      }
    ]
  },
  {
    "id": 38,
    "language": "c",
    "year": 2,
    "title": "Tower of Hanoi Moves",
    "category": "Functions & Recursion",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given N disks in the Tower of Hanoi problem, compute the minimum number of moves required using recursion: T(n) = 2 * T(n - 1) + 1 with T(0) = 0.",
    "inputFormat": "A single integer N.",
    "outputFormat": "Print the minimum number of moves.",
    "constraints": [
      "0 <= N <= 30"
    ],
    "sampleInput": "4",
    "sampleOutput": "15",
    "explanation": "2^4 - 1 = 15 moves.",
    "hint": "Recursively return n == 0 ? 0 : 2 * hanoi(n - 1) + 1.",
    "starterCode": "#include <stdio.h>\n\nlong long hanoi(int n) {\n    // Recursive Tower of Hanoi move count\n    return 0;\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) printf(\"%lld\\n\", hanoi(n));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long hanoi(int n) {\n    if (n == 0) return 0;\n    return 2LL * hanoi(n - 1) + 1LL;\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) == 1) printf(\"%lld\\n\", hanoi(n));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4",
        "expected": "15"
      },
      {
        "input": "1",
        "expected": "1"
      },
      {
        "input": "10",
        "expected": "1023"
      }
    ]
  },
  {
    "id": 39,
    "language": "c",
    "year": 2,
    "title": "Check Sorted Array Recursively",
    "category": "Functions & Recursion",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given N integers, write a recursive function to check if the array is sorted in non-decreasing order. Print SORTED or UNSORTED.",
    "inputFormat": "First line: integer N. Second line: N space-separated integers.",
    "outputFormat": "Print SORTED or UNSORTED.",
    "constraints": [
      "1 <= N <= 1000"
    ],
    "sampleInput": "5\n2 4 4 7 9",
    "sampleOutput": "SORTED",
    "explanation": "Every element is <= the next element.",
    "hint": "Base case: n <= 1 returns 1. Otherwise check arr[0] <= arr[1] && is_sorted(arr + 1, n - 1).",
    "starterCode": "#include <stdio.h>\n\nint is_sorted(const int *arr, int n) {\n    // Recursively check non-decreasing order\n    return 1;\n}\n\nint main(void) {\n    int n, arr[1005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%s\\n\", is_sorted(arr, n) ? \"SORTED\" : \"UNSORTED\");\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint is_sorted(const int *arr, int n) {\n    if (n <= 1) return 1;\n    if (arr[0] > arr[1]) return 0;\n    return is_sorted(arr + 1, n - 1);\n}\n\nint main(void) {\n    int n, arr[1005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%s\\n\", is_sorted(arr, n) ? \"SORTED\" : \"UNSORTED\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n2 4 4 7 9",
        "expected": "SORTED"
      },
      {
        "input": "4\n10 5 6 8",
        "expected": "UNSORTED"
      },
      {
        "input": "1\n42",
        "expected": "SORTED"
      }
    ]
  },
  {
    "id": 40,
    "language": "c",
    "year": 2,
    "title": "Recursive Binary Search",
    "category": "Functions & Recursion",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given a sorted array of N distinct integers and a target integer, find the 0-based index of target using recursive binary search, or print -1 if not found.",
    "inputFormat": "Line 1: N and target. Line 2: N sorted space-separated integers.",
    "outputFormat": "Print the 0-based index or -1.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6 23\n4 8 15 16 23 42",
    "sampleOutput": "4",
    "explanation": "23 is at 0-based index 4.",
    "hint": "Compute mid = low + (high - low) / 2 and recurse left or right.",
    "starterCode": "#include <stdio.h>\n\nint bsearch_rec(const int *arr, int low, int high, int target) {\n    // Recursive binary search\n    return -1;\n}\n\nint main(void) {\n    int n, target, arr[10005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%d\\n\", bsearch_rec(arr, 0, n - 1, target));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint bsearch_rec(const int *arr, int low, int high, int target) {\n    if (low > high) return -1;\n    int mid = low + (high - low) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) return bsearch_rec(arr, mid + 1, high, target);\n    return bsearch_rec(arr, low, mid - 1, target);\n}\n\nint main(void) {\n    int n, target, arr[10005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%d\\n\", bsearch_rec(arr, 0, n - 1, target));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6 23\n4 8 15 16 23 42",
        "expected": "4"
      },
      {
        "input": "5 10\n1 3 5 7 9",
        "expected": "-1"
      },
      {
        "input": "4 1\n1 2 3 4",
        "expected": "0"
      }
    ]
  },
  {
    "id": 41,
    "language": "c",
    "year": 2,
    "title": "Min and Max of Sensor Array",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given N integer readings in an array, find and print the minimum and maximum values separated by a space.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print min and max separated by a space.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "5\n12 -3 45 8 19",
    "sampleOutput": "-3 45",
    "explanation": "Minimum is -3 and maximum is 45.",
    "hint": "Initialize min and max with arr[0], then scan from index 1 to N - 1.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Read N elements and find min & max\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int mn = arr[0], mx = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] < mn) mn = arr[i];\n        if (arr[i] > mx) mx = arr[i];\n    }\n    printf(\"%d %d\\n\", mn, mx);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n12 -3 45 8 19",
        "expected": "-3 45"
      },
      {
        "input": "1\n7",
        "expected": "7 7"
      },
      {
        "input": "4\n-10 -20 -5 -15",
        "expected": "-20 -5"
      }
    ]
  },
  {
    "id": 42,
    "language": "c",
    "year": 2,
    "title": "Reverse Array In-Place",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Reverse an array of N integers in-place and print the resulting elements separated by single spaces.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the reversed array elements separated by spaces.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "5\n1 2 3 4 5",
    "sampleOutput": "5 4 3 2 1",
    "explanation": "Reversing [1, 2, 3, 4, 5] produces [5, 4, 3, 2, 1].",
    "hint": "Swap arr[l] and arr[r] while l < r.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Reverse array in place\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int l = 0, r = n - 1; l < r; l++, r--) {\n        int t = arr[l]; arr[l] = arr[r]; arr[r] = t;\n    }\n    for (int i = 0; i < n; i++) {\n        printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n1 2 3 4 5",
        "expected": "5 4 3 2 1"
      },
      {
        "input": "4\n10 20 30 40",
        "expected": "40 30 20 10"
      },
      {
        "input": "1\n99",
        "expected": "99"
      }
    ]
  },
  {
    "id": 43,
    "language": "c",
    "year": 2,
    "title": "Second Largest Distinct Element",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Find the second largest distinct integer in an array of N integers. If no second distinct value exists, print NONE.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the second largest distinct integer or NONE.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6\n10 20 20 5 18 9",
    "sampleOutput": "18",
    "explanation": "The largest distinct value is 20 and the second largest is 18.",
    "hint": "Track first and second largest using flags so negative numbers work cleanly.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Find second largest distinct element\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int has_first = 0, has_second = 0, first = 0, second = 0;\n    for (int i = 0; i < n; i++) {\n        int x = arr[i];\n        if (!has_first || x > first) {\n            if (has_first && x != first) { second = first; has_second = 1; }\n            first = x; has_first = 1;\n        } else if (x < first && (!has_second || x > second)) {\n            second = x; has_second = 1;\n        }\n    }\n    if (has_second) printf(\"%d\\n\", second);\n    else printf(\"NONE\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\n10 20 20 5 18 9",
        "expected": "18"
      },
      {
        "input": "3\n7 7 7",
        "expected": "NONE"
      },
      {
        "input": "4\n-5 -2 -10 -3",
        "expected": "-3"
      }
    ]
  },
  {
    "id": 44,
    "language": "c",
    "year": 2,
    "title": "Rotate Buffer Right by K",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Rotate an array of N integers to the right by K positions and print the resulting array.",
    "inputFormat": "Line 1: N and K. Line 2: N space-separated integers.",
    "outputFormat": "Print N space-separated integers after rotation.",
    "constraints": [
      "1 <= N <= 10000",
      "0 <= K <= 1000000"
    ],
    "sampleInput": "5 2\n1 2 3 4 5",
    "sampleOutput": "4 5 1 2 3",
    "explanation": "Rotating [1,2,3,4,5] right by 2 places gives [4,5,1,2,3].",
    "hint": "Reduce k = k % n, then reverse the whole array, the first k elements, and the remaining n - k elements.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, k, arr[10005];\n    // Rotate array right by k\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nstatic void rev(int *a, int l, int r) {\n    while (l < r) { int t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }\n}\n\nint main(void) {\n    int n, k, arr[10005];\n    if (scanf(\"%d %d\", &n, &k) != 2 || n <= 0) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    k %= n;\n    if (k > 0) {\n        rev(arr, 0, n - 1);\n        rev(arr, 0, k - 1);\n        rev(arr, k, n - 1);\n    }\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5 2\n1 2 3 4 5",
        "expected": "4 5 1 2 3"
      },
      {
        "input": "4 6\n10 20 30 40",
        "expected": "30 40 10 20"
      },
      {
        "input": "3 0\n7 8 9",
        "expected": "7 8 9"
      }
    ]
  },
  {
    "id": 45,
    "language": "c",
    "year": 2,
    "title": "Deduplicate Sorted Readings",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given a sorted array of N integers, remove duplicates in-place and print the unique elements in order.",
    "inputFormat": "Line 1: N. Line 2: N sorted space-separated integers.",
    "outputFormat": "Print the unique elements separated by spaces.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "7\n1 1 2 3 3 3 5",
    "sampleOutput": "1 2 3 5",
    "explanation": "The unique sorted elements are 1, 2, 3, and 5.",
    "hint": "Keep a write index w = 1 and copy arr[i] whenever arr[i] != arr[w - 1].",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Remove duplicates from sorted array\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int w = 1;\n    for (int i = 1; i < n; i++) {\n        if (arr[i] != arr[w - 1]) arr[w++] = arr[i];\n    }\n    for (int i = 0; i < w; i++) printf(\"%d%s\", arr[i], (i + 1 < w) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "7\n1 1 2 3 3 3 5",
        "expected": "1 2 3 5"
      },
      {
        "input": "4\n8 8 8 8",
        "expected": "8"
      },
      {
        "input": "3\n-2 0 4",
        "expected": "-2 0 4"
      }
    ]
  },
  {
    "id": 46,
    "language": "c",
    "year": 2,
    "title": "Moving Average Sensor Filter",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Smooth N integer ADC samples using a moving average of window size K. Print each window average rounded to 2 decimal places.",
    "inputFormat": "Line 1: N and K. Line 2: N space-separated integers.",
    "outputFormat": "Print (N - K + 1) space-separated averages formatted to 2 decimal places.",
    "constraints": [
      "1 <= K <= N <= 10000"
    ],
    "sampleInput": "5 3\n10 20 30 40 50",
    "sampleOutput": "20.00 30.00 40.00",
    "explanation": "(10+20+30)/3 = 20.00, (20+30+40)/3 = 30.00, (30+40+50)/3 = 40.00.",
    "hint": "Maintain a sliding window sum in O(N) time.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, k, arr[10005];\n    // Compute moving averages\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, k, arr[10005];\n    if (scanf(\"%d %d\", &n, &k) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    long long sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += arr[i];\n        if (i >= k) sum -= arr[i - k];\n        if (i >= k - 1) {\n            printf(\"%.2f%s\", (double)sum / k, (i + 1 < n) ? \" \" : \"\\n\");\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5 3\n10 20 30 40 50",
        "expected": "20.00 30.00 40.00"
      },
      {
        "input": "4 2\n1 2 4 8",
        "expected": "1.50 3.00 6.00"
      },
      {
        "input": "3 3\n5 5 6",
        "expected": "5.33"
      }
    ]
  },
  {
    "id": 47,
    "language": "c",
    "year": 2,
    "title": "Frequency of Target Reading",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Count how many times a target integer appears in an array of N sensor readings.",
    "inputFormat": "Line 1: N and target. Line 2: N space-separated integers.",
    "outputFormat": "Print the occurrence count.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6 25\n10 25 30 25 25 40",
    "sampleOutput": "3",
    "explanation": "25 appears 3 times in the array.",
    "hint": "Loop through all N items and increment count whenever arr[i] == target.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, target, x, count = 0;\n    // Count occurrences of target\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, target, x, count = 0;\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (x == target) count++;\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6 25\n10 25 30 25 25 40",
        "expected": "3"
      },
      {
        "input": "4 99\n1 2 3 4",
        "expected": "0"
      },
      {
        "input": "3 0\n0 0 0",
        "expected": "3"
      }
    ]
  },
  {
    "id": 48,
    "language": "c",
    "year": 2,
    "title": "Two Sum Indices",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given N integers and a target sum, find the first pair of 0-based indices (i < j) such that arr[i] + arr[j] == target. Print 'i j', or '-1' if no pair exists.",
    "inputFormat": "Line 1: N and target. Line 2: N space-separated integers.",
    "outputFormat": "Print i and j separated by a space, or -1.",
    "constraints": [
      "2 <= N <= 5000"
    ],
    "sampleInput": "4 9\n2 7 11 15",
    "sampleOutput": "0 1",
    "explanation": "arr[0] + arr[1] = 2 + 7 = 9.",
    "hint": "Check pairs (i, j) with i < j in lexicographical order.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, target, arr[5005];\n    // Find i < j such that arr[i] + arr[j] == target\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, target, arr[5005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n; j++) {\n            if (arr[i] + arr[j] == target) {\n                printf(\"%d %d\\n\", i, j);\n                return 0;\n            }\n        }\n    }\n    printf(\"-1\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4 9\n2 7 11 15",
        "expected": "0 1"
      },
      {
        "input": "3 6\n3 2 4",
        "expected": "1 2"
      },
      {
        "input": "3 10\n1 2 3",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 49,
    "language": "c",
    "year": 2,
    "title": "Maximum Subarray Sum (Kadane)",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Find the maximum sum of any non-empty contiguous subarray in an array of N integers.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the maximum subarray sum.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "9\n-2 1 -3 4 -1 2 1 -5 4",
    "sampleOutput": "6",
    "explanation": "The subarray [4, -1, 2, 1] has the largest sum 6.",
    "hint": "Use Kadane's algorithm: cur = max(x, cur + x); best = max(best, cur).",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    // Compute maximum subarray sum\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    long long x, cur, best;\n    scanf(\"%lld\", &x);\n    cur = best = x;\n    for (int i = 1; i < n; i++) {\n        scanf(\"%lld\", &x);\n        cur = (cur + x > x) ? (cur + x) : x;\n        if (cur > best) best = cur;\n    }\n    printf(\"%lld\\n\", best);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "9\n-2 1 -3 4 -1 2 1 -5 4",
        "expected": "6"
      },
      {
        "input": "3\n-5 -2 -8",
        "expected": "-2"
      },
      {
        "input": "4\n1 2 3 4",
        "expected": "10"
      }
    ]
  },
  {
    "id": 50,
    "language": "c",
    "year": 2,
    "title": "Missing Packet Sequence ID",
    "category": "Arrays & Sensor Buffers",
    "difficulty": "Medium",
    "xp": 50,
    "description": "An array of N integers contains distinct sequence IDs from 0 to N with exactly one ID missing. Find the missing ID.",
    "inputFormat": "Line 1: N. Line 2: N distinct integers from [0, N].",
    "outputFormat": "Print the missing integer.",
    "constraints": [
      "1 <= N <= 100000"
    ],
    "sampleInput": "4\n3 0 1 4",
    "sampleOutput": "2",
    "explanation": "Out of {0, 1, 2, 3, 4}, 2 is missing.",
    "hint": "XOR all indices 0..N with all N array elements, or subtract the sum from N*(N+1)/2.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    // Find missing number in 0..N\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, x;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    int xr = n;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        xr ^= i ^ x;\n    }\n    printf(\"%d\\n\", xr);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n3 0 1 4",
        "expected": "2"
      },
      {
        "input": "3\n0 1 2",
        "expected": "3"
      },
      {
        "input": "1\n1",
        "expected": "0"
      }
    ]
  },
  {
    "id": 51,
    "language": "c",
    "year": 2,
    "title": "Swap via Pointers",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Write a function swap_ptr(int *a, int *b) that swaps two integers using pointers, then print the swapped values.",
    "inputFormat": "Two space-separated integers a and b.",
    "outputFormat": "Print the swapped values separated by a space.",
    "constraints": [
      "-1000000 <= a, b <= 1000000"
    ],
    "sampleInput": "15 30",
    "sampleOutput": "30 15",
    "explanation": "Passing &a and &b lets swap_ptr modify caller variables directly.",
    "hint": "Dereference pointers with *a and *b inside swap_ptr.",
    "starterCode": "#include <stdio.h>\n\nvoid swap_ptr(int *a, int *b) {\n    // Swap *a and *b\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        swap_ptr(&a, &b);\n        printf(\"%d %d\\n\", a, b);\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nvoid swap_ptr(int *a, int *b) {\n    int tmp = *a;\n    *a = *b;\n    *b = tmp;\n}\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        swap_ptr(&a, &b);\n        printf(\"%d %d\\n\", a, b);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "15 30",
        "expected": "30 15"
      },
      {
        "input": "-7 19",
        "expected": "19 -7"
      },
      {
        "input": "0 0",
        "expected": "0 0"
      }
    ]
  },
  {
    "id": 52,
    "language": "c",
    "year": 2,
    "title": "Array Sum Using Pointer Traversal",
    "category": "Pointers & Memory",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Compute the sum of N integers in an array by advancing a pointer (const int *p) from the start to the end pointer.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the total sum as a 64-bit integer.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "5\n4 8 12 16 20",
    "sampleOutput": "60",
    "explanation": "4 + 8 + 12 + 16 + 20 = 60.",
    "hint": "Loop with for (const int *p = arr; p < arr + n; p++) sum += *p;.",
    "starterCode": "#include <stdio.h>\n\nlong long sum_ptr(const int *arr, int n) {\n    // Traverse using pointer arithmetic\n    return 0;\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%lld\\n\", sum_ptr(arr, n));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nlong long sum_ptr(const int *arr, int n) {\n    long long sum = 0;\n    for (const int *p = arr; p < arr + n; p++) sum += *p;\n    return sum;\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    printf(\"%lld\\n\", sum_ptr(arr, n));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n4 8 12 16 20",
        "expected": "60"
      },
      {
        "input": "3\n-5 5 10",
        "expected": "10"
      },
      {
        "input": "1\n42",
        "expected": "42"
      }
    ]
  },
  {
    "id": 53,
    "language": "c",
    "year": 2,
    "title": "Reverse Array with Two Pointers",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Reverse an array of N integers using two pointers (int *left and int *right) without array indexing inside the reversal loop.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the reversed array elements separated by spaces.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "4\n10 20 30 40",
    "sampleOutput": "40 30 20 10",
    "explanation": "Pointers start at arr and arr + n - 1 and move inward.",
    "hint": "while (left < right) { swap(*left, *right); left++; right--; }",
    "starterCode": "#include <stdio.h>\n\nvoid reverse_ptr(int *left, int *right) {\n    // Reverse using pointers\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    reverse_ptr(arr, arr + n - 1);\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nvoid reverse_ptr(int *left, int *right) {\n    while (left < right) {\n        int t = *left;\n        *left++ = *right;\n        *right-- = t;\n    }\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    reverse_ptr(arr, arr + n - 1);\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "4\n10 20 30 40",
        "expected": "40 30 20 10"
      },
      {
        "input": "5\n1 3 5 7 9",
        "expected": "9 7 5 3 1"
      },
      {
        "input": "1\n8",
        "expected": "8"
      }
    ]
  },
  {
    "id": 54,
    "language": "c",
    "year": 2,
    "title": "Min and Max via Out-Parameters",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Write a function find_minmax(const int *arr, int n, int *out_min, int *out_max) that returns both minimum and maximum via pointer out-parameters.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print out_min and out_max separated by a space.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "5\n9 2 14 -1 6",
    "sampleOutput": "-1 14",
    "explanation": "C functions return one value, so pointer parameters let us return multiple outputs.",
    "hint": "Initialize *out_min = *out_max = arr[0] and update while iterating.",
    "starterCode": "#include <stdio.h>\n\nvoid find_minmax(const int *arr, int n, int *out_min, int *out_max) {\n    // Populate *out_min and *out_max\n}\n\nint main(void) {\n    int n, arr[10005], mn, mx;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    find_minmax(arr, n, &mn, &mx);\n    printf(\"%d %d\\n\", mn, mx);\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nvoid find_minmax(const int *arr, int n, int *out_min, int *out_max) {\n    *out_min = *out_max = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] < *out_min) *out_min = arr[i];\n        if (arr[i] > *out_max) *out_max = arr[i];\n    }\n}\n\nint main(void) {\n    int n, arr[10005], mn, mx;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    find_minmax(arr, n, &mn, &mx);\n    printf(\"%d %d\\n\", mn, mx);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n9 2 14 -1 6",
        "expected": "-1 14"
      },
      {
        "input": "3\n0 0 0",
        "expected": "0 0"
      },
      {
        "input": "4\n-50 -20 -90 -10",
        "expected": "-90 -10"
      }
    ]
  },
  {
    "id": 55,
    "language": "c",
    "year": 2,
    "title": "Custom my_strlen Using Pointers",
    "category": "Pointers & Memory",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Implement your own string length function my_strlen(const char *s) without calling <string.h> strlen.",
    "inputFormat": "A single line string (may include spaces).",
    "outputFormat": "Print the integer length of the string excluding the trailing newline.",
    "constraints": [
      "0 <= length <= 1000"
    ],
    "sampleInput": "Embedded C",
    "sampleOutput": "10",
    "explanation": "'Embedded C' has 10 characters including the space.",
    "hint": "Advance const char *p = s until *p == '\\0', then return (int)(p - s).",
    "starterCode": "#include <stdio.h>\n\nint my_strlen(const char *s) {\n    // Compute length without strlen()\n    return 0;\n}\n\nint main(void) {\n    char buf[1024];\n    if (!fgets(buf, sizeof(buf), stdin)) return 0;\n    int len = my_strlen(buf);\n    if (len > 0 && (buf[len - 1] == '\\n' || buf[len - 1] == '\\r')) buf[--len] = '\\0';\n    if (len > 0 && buf[len - 1] == '\\r') buf[--len] = '\\0';\n    printf(\"%d\\n\", my_strlen(buf));\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint my_strlen(const char *s) {\n    const char *p = s;\n    while (*p != '\\0') p++;\n    return (int)(p - s);\n}\n\nint main(void) {\n    char buf[1024];\n    if (!fgets(buf, sizeof(buf), stdin)) return 0;\n    int len = my_strlen(buf);\n    while (len > 0 && (buf[len - 1] == '\\n' || buf[len - 1] == '\\r')) buf[--len] = '\\0';\n    printf(\"%d\\n\", my_strlen(buf));\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "Embedded C",
        "expected": "10"
      },
      {
        "input": "STM32F4",
        "expected": "7"
      },
      {
        "input": "UART",
        "expected": "4"
      }
    ]
  },
  {
    "id": 56,
    "language": "c",
    "year": 2,
    "title": "Custom my_strcmp Using Pointers",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Implement my_strcmp(const char *a, const char *b) without <string.h>. Print -1 if a < b, 0 if a == b, and 1 if a > b.",
    "inputFormat": "Two whitespace-separated strings a and b.",
    "outputFormat": "Print -1, 0, or 1.",
    "constraints": [
      "1 <= length(a), length(b) <= 500"
    ],
    "sampleInput": "uart spi",
    "sampleOutput": "1",
    "explanation": "'uart' is lexicographically greater than 'spi', so output is 1.",
    "hint": "Advance both pointers while *a && (*a == *b), then compare *(unsigned char *)a and *(unsigned char *)b.",
    "starterCode": "#include <stdio.h>\n\nint my_strcmp(const char *a, const char *b) {\n    // Return -1, 0, or 1\n    return 0;\n}\n\nint main(void) {\n    char a[505], b[505];\n    if (scanf(\"%504s %504s\", a, b) == 2) {\n        printf(\"%d\\n\", my_strcmp(a, b));\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint my_strcmp(const char *a, const char *b) {\n    while (*a != '\\0' && *a == *b) { a++; b++; }\n    unsigned char ca = (unsigned char)*a;\n    unsigned char cb = (unsigned char)*b;\n    if (ca < cb) return -1;\n    if (ca > cb) return 1;\n    return 0;\n}\n\nint main(void) {\n    char a[505], b[505];\n    if (scanf(\"%504s %504s\", a, b) == 2) {\n        printf(\"%d\\n\", my_strcmp(a, b));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "uart spi",
        "expected": "1"
      },
      {
        "input": "i2c i2c",
        "expected": "0"
      },
      {
        "input": "adc pwm",
        "expected": "-1"
      }
    ]
  },
  {
    "id": 57,
    "language": "c",
    "year": 2,
    "title": "Segregate 0s and 1s with Pointers",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given an array of N binary GPIO pin states (0 or 1), move all 0s before all 1s in-place using two pointers.",
    "inputFormat": "Line 1: N. Line 2: N integers (each 0 or 1).",
    "outputFormat": "Print the segregated N integers separated by spaces.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6\n1 0 1 0 0 1",
    "sampleOutput": "0 0 0 1 1 1",
    "explanation": "All three 0s come before all three 1s.",
    "hint": "Use left and right pointers: advance left while *left == 0, decrement right while *right == 1, then swap.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Segregate 0s and 1s using pointers\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int *l = arr, *r = arr + n - 1;\n    while (l < r) {\n        while (l < r && *l == 0) l++;\n        while (l < r && *r == 1) r--;\n        if (l < r) { int t = *l; *l = *r; *r = t; l++; r--; }\n    }\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\n1 0 1 0 0 1",
        "expected": "0 0 0 1 1 1"
      },
      {
        "input": "4\n0 0 0 0",
        "expected": "0 0 0 0"
      },
      {
        "input": "5\n1 1 0 1 0",
        "expected": "0 0 1 1 1"
      }
    ]
  },
  {
    "id": 58,
    "language": "c",
    "year": 2,
    "title": "Pointer-Based Binary Search",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Write a function find_ptr(const int *begin, const int *end, int target) that returns a pointer to target in a sorted array, or NULL if absent. Print the 0-based index or -1.",
    "inputFormat": "Line 1: N and target. Line 2: N sorted integers.",
    "outputFormat": "Print 0-based index or -1.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "5 30\n10 20 30 40 50",
    "sampleOutput": "2",
    "explanation": "30 is located at arr + 2, so index is 2.",
    "hint": "Compute mid = low + (high - low) / 2 where low and high are pointers.",
    "starterCode": "#include <stdio.h>\n\nconst int *find_ptr(const int *low, const int *high, int target) {\n    // Binary search returning pointer\n    return NULL;\n}\n\nint main(void) {\n    int n, target, arr[10005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    const int *found = find_ptr(arr, arr + n, target);\n    printf(\"%d\\n\", found ? (int)(found - arr) : -1);\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nconst int *find_ptr(const int *low, const int *high, int target) {\n    while (low < high) {\n        const int *mid = low + (high - low) / 2;\n        if (*mid == target) return mid;\n        if (*mid < target) low = mid + 1;\n        else high = mid;\n    }\n    return NULL;\n}\n\nint main(void) {\n    int n, target, arr[10005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    const int *found = find_ptr(arr, arr + n, target);\n    printf(\"%d\\n\", found ? (int)(found - arr) : -1);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5 30\n10 20 30 40 50",
        "expected": "2"
      },
      {
        "input": "4 25\n10 20 30 40",
        "expected": "-1"
      },
      {
        "input": "3 10\n10 20 30",
        "expected": "0"
      }
    ]
  },
  {
    "id": 59,
    "language": "c",
    "year": 2,
    "title": "Matrix Transpose via Flat Pointer",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given an R x C integer matrix stored in row-major order, compute and print its C x R transpose using pointer offset arithmetic *(mat + r * C + c).",
    "inputFormat": "Line 1: R and C. Next R lines: C integers each.",
    "outputFormat": "Print C lines, each with R space-separated integers.",
    "constraints": [
      "1 <= R, C <= 50"
    ],
    "sampleInput": "2 3\n1 2 3\n4 5 6",
    "sampleOutput": "1 4\n2 5\n3 6",
    "explanation": "Rows become columns in the 3 x 2 transposed matrix.",
    "hint": "Read into a flat array mat[R*C] and print mat[r * C + c] for c = 0..C-1, r = 0..R-1.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int r, c, mat[2505];\n    // Read R x C matrix and print transpose\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int r, c, mat[2505];\n    if (scanf(\"%d %d\", &r, &c) != 2) return 0;\n    for (int i = 0; i < r * c; i++) scanf(\"%d\", mat + i);\n    for (int j = 0; j < c; j++) {\n        for (int i = 0; i < r; i++) {\n            printf(\"%d%s\", *(mat + i * c + j), (i + 1 < r) ? \" \" : \"\\n\");\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "2 3\n1 2 3\n4 5 6",
        "expected": "1 4\n2 5\n3 6"
      },
      {
        "input": "2 2\n7 8\n9 10",
        "expected": "7 9\n8 10"
      },
      {
        "input": "1 3\n5 6 7",
        "expected": "5\n6\n7"
      }
    ]
  },
  {
    "id": 60,
    "language": "c",
    "year": 2,
    "title": "Safe Bounded Buffer Copy",
    "category": "Pointers & Memory",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Write safe_copy(char *dst, size_t dst_cap, const char *src) that copies at most dst_cap - 1 characters and always null-terminates dst (when dst_cap > 0). Print the resulting dst string.",
    "inputFormat": "Line 1: integer dst_cap. Line 2: source word (no spaces).",
    "outputFormat": "Print the safely copied string (or EMPTY if result is empty).",
    "constraints": [
      "1 <= dst_cap <= 100",
      "1 <= length(src) <= 500"
    ],
    "sampleInput": "6\nMICROCONTROLLER",
    "sampleOutput": "MICRO",
    "explanation": "With capacity 6, at most 5 characters plus '\\0' fit, yielding 'MICRO'.",
    "hint": "Copy while i + 1 < dst_cap && src[i] != '\\0', then set dst[i] = '\\0'.",
    "starterCode": "#include <stdio.h>\n#include <stddef.h>\n\nvoid safe_copy(char *dst, size_t dst_cap, const char *src) {\n    // Bounded copy with guaranteed NUL termination\n}\n\nint main(void) {\n    size_t cap;\n    char src[505], dst[105];\n    if (scanf(\"%zu %504s\", &cap, src) == 2) {\n        safe_copy(dst, cap, src);\n        printf(\"%s\\n\", dst[0] ? dst : \"EMPTY\");\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stddef.h>\n\nvoid safe_copy(char *dst, size_t dst_cap, const char *src) {\n    if (dst_cap == 0) return;\n    size_t i = 0;\n    while (i + 1 < dst_cap && src[i] != '\\0') {\n        dst[i] = src[i];\n        i++;\n    }\n    dst[i] = '\\0';\n}\n\nint main(void) {\n    size_t cap;\n    char src[505], dst[105];\n    if (scanf(\"%zu %504s\", &cap, src) == 2) {\n        safe_copy(dst, cap, src);\n        printf(\"%s\\n\", dst[0] ? dst : \"EMPTY\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\nMICROCONTROLLER",
        "expected": "MICRO"
      },
      {
        "input": "10\nSPI",
        "expected": "SPI"
      },
      {
        "input": "1\nHELLO",
        "expected": "EMPTY"
      }
    ]
  },
  {
    "id": 61,
    "language": "c",
    "year": 2,
    "title": "Palindrome String Check",
    "category": "Strings & Serial Parsing",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given a single word string, print PALINDROME if it reads the same forwards and backwards (case-sensitive), else print NOT PALINDROME.",
    "inputFormat": "A single non-empty word without spaces.",
    "outputFormat": "Print PALINDROME or NOT PALINDROME.",
    "constraints": [
      "1 <= length <= 500"
    ],
    "sampleInput": "level",
    "sampleOutput": "PALINDROME",
    "explanation": "'level' reversed is 'level'.",
    "hint": "Compare s[l] and s[r] from both ends moving inward.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[505];\n    // Check string palindrome\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[505];\n    if (scanf(\"%504s\", s) == 1) {\n        int l = 0, r = (int)strlen(s) - 1, ok = 1;\n        while (l < r) {\n            if (s[l++] != s[r--]) { ok = 0; break; }\n        }\n        printf(\"%s\\n\", ok ? \"PALINDROME\" : \"NOT PALINDROME\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "level",
        "expected": "PALINDROME"
      },
      {
        "input": "uart",
        "expected": "NOT PALINDROME"
      },
      {
        "input": "a",
        "expected": "PALINDROME"
      }
    ]
  },
  {
    "id": 62,
    "language": "c",
    "year": 2,
    "title": "Count Vowels, Consonants, Digits",
    "category": "Strings & Serial Parsing",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given a line of text, count the number of vowels, consonants, and digits, and print the three counts separated by spaces.",
    "inputFormat": "A single line of ASCII text.",
    "outputFormat": "Print 'vowels consonants digits'.",
    "constraints": [
      "1 <= length <= 1000"
    ],
    "sampleInput": "ESP32 Node 101",
    "sampleOutput": "3 4 5",
    "explanation": "Vowels: E, o, e (3); consonants: S, P, N, d (4); digits: 3, 2, 1, 0, 1 (5).",
    "hint": "Use isalpha((unsigned char)c) and isdigit((unsigned char)c) from <ctype.h>.",
    "starterCode": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[1005];\n    // Count vowels, consonants, and digits\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char line[1005];\n    if (!fgets(line, sizeof(line), stdin)) return 0;\n    int v = 0, c = 0, d = 0;\n    for (int i = 0; line[i] != '\\0'; i++) {\n        unsigned char ch = (unsigned char)line[i];\n        if (isdigit(ch)) d++;\n        else if (isalpha(ch)) {\n            char lc = (char)tolower(ch);\n            if (lc == 'a' || lc == 'e' || lc == 'i' || lc == 'o' || lc == 'u') v++;\n            else c++;\n        }\n    }\n    printf(\"%d %d %d\\n\", v, c, d);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "ESP32 Node 101",
        "expected": "3 4 5"
      },
      {
        "input": "AEIOU 123",
        "expected": "5 0 3"
      },
      {
        "input": "PWM",
        "expected": "0 3 0"
      }
    ]
  },
  {
    "id": 63,
    "language": "c",
    "year": 2,
    "title": "Reverse Words in Serial Line",
    "category": "Strings & Serial Parsing",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given a sentence of space-separated words, print the words in reverse order separated by single spaces.",
    "inputFormat": "A single line containing 1 to 100 words.",
    "outputFormat": "Print the words in reversed order separated by single spaces.",
    "constraints": [
      "1 <= length <= 1000"
    ],
    "sampleInput": "SET PWM CH1 75",
    "sampleOutput": "75 CH1 PWM SET",
    "explanation": "Word order is reversed while each word stays intact.",
    "hint": "Tokenize words using strtok or manual scanning into an array of pointers, then print backward.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[1005];\n    // Reverse word order\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[1005];\n    if (!fgets(line, sizeof(line), stdin)) return 0;\n    char *words[200];\n    int count = 0;\n    char *tok = strtok(line, \" \\t\\r\\n\");\n    while (tok && count < 200) {\n        words[count++] = tok;\n        tok = strtok(NULL, \" \\t\\r\\n\");\n    }\n    for (int i = count - 1; i >= 0; i--) {\n        printf(\"%s%s\", words[i], (i > 0) ? \" \" : \"\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "SET PWM CH1 75",
        "expected": "75 CH1 PWM SET"
      },
      {
        "input": "READ ADC 0",
        "expected": "0 ADC READ"
      },
      {
        "input": "PING",
        "expected": "PING"
      }
    ]
  },
  {
    "id": 64,
    "language": "c",
    "year": 2,
    "title": "Anagram Strings Check",
    "category": "Strings & Serial Parsing",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given two lowercase strings a and b, print ANAGRAM if one is a rearrangement of the other, else print NOT ANAGRAM.",
    "inputFormat": "Two space-separated lowercase strings a and b.",
    "outputFormat": "Print ANAGRAM or NOT ANAGRAM.",
    "constraints": [
      "1 <= length <= 500",
      "Only lowercase letters 'a'..'z'."
    ],
    "sampleInput": "listen silent",
    "sampleOutput": "ANAGRAM",
    "explanation": "Both strings have identical character frequencies.",
    "hint": "Count frequencies in an int freq[26] array: increment for a, decrement for b.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char a[505], b[505];\n    // Check anagram\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[505], b[505];\n    if (scanf(\"%504s %504s\", a, b) == 2) {\n        int freq[26] = {0};\n        for (int i = 0; a[i]; i++) freq[a[i] - 'a']++;\n        for (int i = 0; b[i]; i++) freq[b[i] - 'a']--;\n        int ok = 1;\n        for (int i = 0; i < 26; i++) if (freq[i] != 0) ok = 0;\n        printf(\"%s\\n\", ok ? \"ANAGRAM\" : \"NOT ANAGRAM\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "listen silent",
        "expected": "ANAGRAM"
      },
      {
        "input": "hello world",
        "expected": "NOT ANAGRAM"
      },
      {
        "input": "timer remit",
        "expected": "ANAGRAM"
      }
    ]
  },
  {
    "id": 65,
    "language": "c",
    "year": 2,
    "title": "Hex String to Unsigned Integer",
    "category": "Strings & Serial Parsing",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Parse a hexadecimal register address string (with or without '0x' / '0X' prefix) and print its unsigned decimal value.",
    "inputFormat": "A hexadecimal string of up to 8 hex digits (optionally prefixed with 0x).",
    "outputFormat": "Print the unsigned decimal integer.",
    "constraints": [
      "Value fits in uint32_t (0..4294967295)."
    ],
    "sampleInput": "0x1A3F",
    "sampleOutput": "6719",
    "explanation": "1*4096 + 10*256 + 3*16 + 15 = 6719.",
    "hint": "Skip '0x'/'0X' if present, then accumulate val = (val << 4) | digit_val.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char hex[20];\n    // Parse hex string to unsigned int\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char hex[20];\n    if (scanf(\"%19s\", hex) == 1) {\n        int i = 0;\n        if (hex[0] == '0' && (hex[1] == 'x' || hex[1] == 'X')) i = 2;\n        unsigned int val = 0;\n        for (; hex[i] != '\\0'; i++) {\n            char c = (char)toupper((unsigned char)hex[i]);\n            unsigned int d = (c >= '0' && c <= '9') ? (unsigned int)(c - '0') : (unsigned int)(c - 'A' + 10);\n            val = (val << 4) | d;\n        }\n        printf(\"%u\\n\", val);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "0x1A3F",
        "expected": "6719"
      },
      {
        "input": "FF",
        "expected": "255"
      },
      {
        "input": "0x0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 66,
    "language": "c",
    "year": 2,
    "title": "Unsigned Int to Uppercase Hex",
    "category": "Strings & Serial Parsing",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Convert a non-negative 32-bit unsigned integer to uppercase hexadecimal without using %X format specifier.",
    "inputFormat": "A single unsigned integer N.",
    "outputFormat": "Print the uppercase hex representation without 0x prefix.",
    "constraints": [
      "0 <= N <= 4294967295"
    ],
    "sampleInput": "255",
    "sampleOutput": "FF",
    "explanation": "255 in base 16 is FF.",
    "hint": "Extract nibbles (n & 0xF), map 0..15 to \"0123456789ABCDEF\", and print in reverse.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    unsigned int n;\n    // Convert to uppercase hex manually\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    unsigned int n;\n    if (scanf(\"%u\", &n) == 1) {\n        if (n == 0) { printf(\"0\\n\"); return 0; }\n        const char *digits = \"0123456789ABCDEF\";\n        char out[12];\n        int len = 0;\n        while (n > 0) {\n            out[len++] = digits[n & 0xFu];\n            n >>= 4;\n        }\n        for (int i = len - 1; i >= 0; i--) putchar(out[i]);\n        putchar('\\n');\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "255",
        "expected": "FF"
      },
      {
        "input": "6719",
        "expected": "1A3F"
      },
      {
        "input": "0",
        "expected": "0"
      }
    ]
  },
  {
    "id": 67,
    "language": "c",
    "year": 2,
    "title": "Run-Length Encoding (RLE)",
    "category": "Strings & Serial Parsing",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Compress a string of letters using Run-Length Encoding where consecutive repeated characters are written as <char><count>.",
    "inputFormat": "A non-empty string of alphabet characters.",
    "outputFormat": "Print the RLE compressed string.",
    "constraints": [
      "1 <= length <= 500"
    ],
    "sampleInput": "aaabbc",
    "sampleOutput": "a3b2c1",
    "explanation": "'a' repeats 3 times, 'b' 2 times, 'c' 1 time.",
    "hint": "Scan with index i, count matching characters starting at i, then print char and count.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char s[505];\n    // Compress string using RLE\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    char s[505];\n    if (scanf(\"%504s\", s) == 1) {\n        for (int i = 0; s[i] != '\\0'; ) {\n            char ch = s[i];\n            int cnt = 0;\n            while (s[i] == ch) { cnt++; i++; }\n            printf(\"%c%d\", ch, cnt);\n        }\n        putchar('\\n');\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "aaabbc",
        "expected": "a3b2c1"
      },
      {
        "input": "abcd",
        "expected": "a1b1c1d1"
      },
      {
        "input": "zzzzz",
        "expected": "z5"
      }
    ]
  },
  {
    "id": 68,
    "language": "c",
    "year": 2,
    "title": "Trim Whitespace Around String",
    "category": "Strings & Serial Parsing",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Read a line of serial text and trim leading and trailing spaces/tabs. Print the trimmed text wrapped in square brackets [text] so spaces are clearly checked.",
    "inputFormat": "A single line of text.",
    "outputFormat": "Print [trimmed_text].",
    "constraints": [
      "0 <= length <= 1000"
    ],
    "sampleInput": "   OK 200   ",
    "sampleOutput": "[OK 200]",
    "explanation": "Leading and trailing spaces are stripped while the inner space stays.",
    "hint": "Advance start pointer past ' ' / '\\t' and move end pointer back before '\\n', '\\r', ' ', '\\t'.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[1005];\n    // Read line, trim, and print [trimmed]\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char line[1005];\n    if (!fgets(line, sizeof(line), stdin)) return 0;\n    int len = (int)strlen(line);\n    while (len > 0 && (line[len - 1] == '\\n' || line[len - 1] == '\\r' || line[len - 1] == ' ' || line[len - 1] == '\\t')) {\n        line[--len] = '\\0';\n    }\n    int start = 0;\n    while (line[start] == ' ' || line[start] == '\\t') start++;\n    printf(\"[%s]\\n\", line + start);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "   OK 200   ",
        "expected": "[OK 200]"
      },
      {
        "input": "SENSOR_READY",
        "expected": "[SENSOR_READY]"
      },
      {
        "input": "   ",
        "expected": "[]"
      }
    ]
  },
  {
    "id": 69,
    "language": "c",
    "year": 2,
    "title": "Parse Telemetry KEY=VALUE Field",
    "category": "Strings & Serial Parsing",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Given a comma-separated telemetry string like TEMP=28,HUM=65,VOLT=3300 and a target key, extract and print its value or NOT_FOUND.",
    "inputFormat": "Line 1: comma-separated KEY=VALUE string (no spaces). Line 2: target key.",
    "outputFormat": "Print the matching value string or NOT_FOUND.",
    "constraints": [
      "1 <= packet length <= 500",
      "Exact key match required (e.g. T should not match TEMP)."
    ],
    "sampleInput": "TEMP=28,HUM=65,VOLT=3300\nHUM",
    "sampleOutput": "65",
    "explanation": "Splitting by ',' gives HUM=65, so the value for key HUM is 65.",
    "hint": "Tokenize by ',' with strtok, locate '=' with strchr, split key and value, then compare with strcmp.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char packet[505], key[100];\n    // Extract value for target key\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char packet[505], key[100];\n    if (scanf(\"%504s %99s\", packet, key) != 2) return 0;\n    char *tok = strtok(packet, \",\");\n    while (tok) {\n        char *eq = strchr(tok, '=');\n        if (eq) {\n            *eq = '\\0';\n            if (strcmp(tok, key) == 0) {\n                printf(\"%s\\n\", eq + 1);\n                return 0;\n            }\n        }\n        tok = strtok(NULL, \",\");\n    }\n    printf(\"NOT_FOUND\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "TEMP=28,HUM=65,VOLT=3300\nHUM",
        "expected": "65"
      },
      {
        "input": "TEMP=28,HUM=65\nT",
        "expected": "NOT_FOUND"
      },
      {
        "input": "MODE=RUN,ERR=0\nERR",
        "expected": "0"
      }
    ]
  },
  {
    "id": 70,
    "language": "c",
    "year": 2,
    "title": "Compute NMEA-0183 XOR Checksum",
    "category": "Strings & Serial Parsing",
    "difficulty": "Hard",
    "xp": 100,
    "description": "In GPS NMEA sentences like $GPGGA,123519,4807.038,N*4A, the checksum is the XOR of all bytes strictly between '$' and '*' (or end of string if '*' is absent). Compute the checksum and print it as 2 uppercase hex digits.",
    "inputFormat": "A single NMEA sentence starting with '$'.",
    "outputFormat": "Print the 2-digit uppercase hex checksum (zero-padded).",
    "constraints": [
      "Sentence length <= 200."
    ],
    "sampleInput": "$GPGLL,5300.97914,N,00259.98174,E,125926,A*28",
    "sampleOutput": "28",
    "explanation": "XORing every byte between '$' and '*' produces 0x28.",
    "hint": "Start after '$' and XOR uint8_t c until '*' or '\\0'; print with %02X.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    char nmea[256];\n    // Compute NMEA XOR checksum between '$' and '*'\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    char nmea[256];\n    if (scanf(\"%255s\", nmea) != 1) return 0;\n    uint8_t cs = 0;\n    int i = (nmea[0] == '$') ? 1 : 0;\n    for (; nmea[i] != '\\0' && nmea[i] != '*'; i++) {\n        cs ^= (uint8_t)nmea[i];\n    }\n    printf(\"%02X\\n\", cs);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "$GPGLL,5300.97914,N,00259.98174,E,125926,A*28",
        "expected": "28"
      },
      {
        "input": "$GPRMC,081836,A*00",
        "expected": "0E"
      },
      {
        "input": "$TEST",
        "expected": "16"
      }
    ]
  },
  {
    "id": 71,
    "language": "c",
    "year": 2,
    "title": "Set Register Bit K",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given a 32-bit unsigned register value reg and bit index k (0..31), set bit k to 1 and print the updated unsigned decimal value.",
    "inputFormat": "Two space-separated integers: reg (uint32_t) and k (0..31).",
    "outputFormat": "Print the updated unsigned 32-bit integer.",
    "constraints": [
      "0 <= reg <= 4294967295",
      "0 <= k <= 31"
    ],
    "sampleInput": "10 0",
    "sampleOutput": "11",
    "explanation": "10 is 1010 in binary; setting bit 0 gives 1011 = 11.",
    "hint": "Use reg | (1U << k).",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    // Set bit k\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    if (scanf(\"%u %d\", &reg, &k) == 2) {\n        printf(\"%u\\n\", reg | (1u << k));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "10 0",
        "expected": "11"
      },
      {
        "input": "0 3",
        "expected": "8"
      },
      {
        "input": "8 3",
        "expected": "8"
      }
    ]
  },
  {
    "id": 72,
    "language": "c",
    "year": 2,
    "title": "Clear Register Bit K",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given a 32-bit unsigned register value reg and bit position k (0..31), clear bit k to 0 and print the updated unsigned value.",
    "inputFormat": "Two space-separated integers: reg and k.",
    "outputFormat": "Print the updated unsigned integer.",
    "constraints": [
      "0 <= reg <= 4294967295",
      "0 <= k <= 31"
    ],
    "sampleInput": "15 2",
    "sampleOutput": "11",
    "explanation": "15 (1111) with bit 2 cleared becomes 1011 = 11.",
    "hint": "Use reg & ~(1u << k).",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    // Clear bit k\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    if (scanf(\"%u %d\", &reg, &k) == 2) {\n        printf(\"%u\\n\", reg & ~(1u << k));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "15 2",
        "expected": "11"
      },
      {
        "input": "8 3",
        "expected": "0"
      },
      {
        "input": "5 1",
        "expected": "5"
      }
    ]
  },
  {
    "id": 73,
    "language": "c",
    "year": 2,
    "title": "Toggle Register Bit K",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Toggle bit k (0..31) of an unsigned 32-bit register value using bitwise XOR and print the result.",
    "inputFormat": "Two space-separated integers: reg and k.",
    "outputFormat": "Print the resulting unsigned 32-bit integer.",
    "constraints": [
      "0 <= reg <= 4294967295",
      "0 <= k <= 31"
    ],
    "sampleInput": "12 1",
    "sampleOutput": "14",
    "explanation": "12 (1100) toggled at bit 1 becomes 1110 = 14.",
    "hint": "Use reg ^ (1u << k).",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    // Toggle bit k\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    if (scanf(\"%u %d\", &reg, &k) == 2) {\n        printf(\"%u\\n\", reg ^ (1u << k));\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12 1",
        "expected": "14"
      },
      {
        "input": "14 1",
        "expected": "12"
      },
      {
        "input": "0 5",
        "expected": "32"
      }
    ]
  },
  {
    "id": 74,
    "language": "c",
    "year": 2,
    "title": "Check Bit Status",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given a 32-bit unsigned register value reg and bit index k (0..31), print 1 if bit k is set, otherwise print 0.",
    "inputFormat": "Two space-separated integers: reg and k.",
    "outputFormat": "Print 1 or 0.",
    "constraints": [
      "0 <= reg <= 4294967295",
      "0 <= k <= 31"
    ],
    "sampleInput": "20 4",
    "sampleOutput": "1",
    "explanation": "20 is 10100 in binary; bit 4 (value 16) is 1.",
    "hint": "Evaluate (reg >> k) & 1u.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    // Check bit k\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int k;\n    if (scanf(\"%u %d\", &reg, &k) == 2) {\n        printf(\"%u\\n\", (reg >> k) & 1u);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "20 4",
        "expected": "1"
      },
      {
        "input": "20 3",
        "expected": "0"
      },
      {
        "input": "2147483648 31",
        "expected": "1"
      }
    ]
  },
  {
    "id": 75,
    "language": "c",
    "year": 2,
    "title": "Count Set Bits (Popcount)",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Count how many 1-bits are present in a 32-bit unsigned integer (Hamming weight).",
    "inputFormat": "A single unsigned 32-bit integer N.",
    "outputFormat": "Print the count of set bits.",
    "constraints": [
      "0 <= N <= 4294967295"
    ],
    "sampleInput": "29",
    "sampleOutput": "4",
    "explanation": "29 in binary is 11101, which contains four 1s.",
    "hint": "Brian Kernighan's trick: repeatedly do n &= (n - 1) and increment count.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t n;\n    // Count 1 bits\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t n;\n    if (scanf(\"%u\", &n) == 1) {\n        int count = 0;\n        while (n != 0) {\n            n &= (n - 1u);\n            count++;\n        }\n        printf(\"%d\\n\", count);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "29",
        "expected": "4"
      },
      {
        "input": "0",
        "expected": "0"
      },
      {
        "input": "255",
        "expected": "8"
      }
    ]
  },
  {
    "id": 76,
    "language": "c",
    "year": 2,
    "title": "Power of Two Check (Bitwise)",
    "category": "Bitwise & Register Operations",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Determine whether a 32-bit unsigned integer N (like a DMA buffer size) is an exact power of 2. Print YES or NO.",
    "inputFormat": "A single unsigned integer N.",
    "outputFormat": "Print YES or NO.",
    "constraints": [
      "0 <= N <= 4294967295"
    ],
    "sampleInput": "256",
    "sampleOutput": "YES",
    "explanation": "256 = 2^8 has exactly one bit set.",
    "hint": "A positive number n is a power of 2 iff (n & (n - 1)) == 0.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t n;\n    // Check if n is power of 2\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t n;\n    if (scanf(\"%u\", &n) == 1) {\n        int ok = (n != 0) && ((n & (n - 1u)) == 0);\n        printf(\"%s\\n\", ok ? \"YES\" : \"NO\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "256",
        "expected": "YES"
      },
      {
        "input": "0",
        "expected": "NO"
      },
      {
        "input": "12",
        "expected": "NO"
      }
    ]
  },
  {
    "id": 77,
    "language": "c",
    "year": 2,
    "title": "Swap Bytes of 16-Bit Value",
    "category": "Bitwise & Register Operations",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Convert a 16-bit unsigned integer between big-endian and little-endian by swapping its high and low bytes. Read and print as uppercase hex (e.g., 1234 -> 3412).",
    "inputFormat": "A 16-bit hex value (with or without 0x).",
    "outputFormat": "Print the byte-swapped 4-digit uppercase hex value.",
    "constraints": [
      "0x0000 <= val <= 0xFFFF"
    ],
    "sampleInput": "0x12AB",
    "sampleOutput": "AB12",
    "explanation": "High byte 0x12 and low byte 0xAB swap to 0xAB12.",
    "hint": "((val & 0x00FFu) << 8) | ((val & 0xFF00u) >> 8).",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int raw;\n    // Swap 16-bit bytes and print %04X\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int raw;\n    if (scanf(\"%x\", &raw) == 1) {\n        uint16_t v = (uint16_t)raw;\n        uint16_t swapped = (uint16_t)(((v & 0x00FFu) << 8) | ((v & 0xFF00u) >> 8));\n        printf(\"%04X\\n\", swapped);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "0x12AB",
        "expected": "AB12"
      },
      {
        "input": "0x00FF",
        "expected": "FF00"
      },
      {
        "input": "0x1234",
        "expected": "3412"
      }
    ]
  },
  {
    "id": 78,
    "language": "c",
    "year": 2,
    "title": "32-Bit Endianness Swap",
    "category": "Bitwise & Register Operations",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Reverse the byte order of a 32-bit unsigned hex integer (e.g., 0x12345678 -> 78563412).",
    "inputFormat": "A 32-bit hex integer (with or without 0x).",
    "outputFormat": "Print the swapped 8-digit uppercase hex value.",
    "constraints": [
      "Fits in uint32_t."
    ],
    "sampleInput": "0x12345678",
    "sampleOutput": "78563412",
    "explanation": "Bytes 12 34 56 78 reverse to 78 56 34 12.",
    "hint": "Mask and shift each of the 4 bytes by 24, 8, -8, -24 bits.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t v;\n    // Reverse 4 bytes of v\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t v;\n    if (scanf(\"%x\", &v) == 1) {\n        uint32_t res = ((v & 0x000000FFu) << 24)\n                     | ((v & 0x0000FF00u) << 8)\n                     | ((v & 0x00FF0000u) >> 8)\n                     | ((v & 0xFF000000u) >> 24);\n        printf(\"%08X\\n\", res);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "0x12345678",
        "expected": "78563412"
      },
      {
        "input": "0x00000001",
        "expected": "01000000"
      },
      {
        "input": "0xAABBCCDD",
        "expected": "DDCCBBAA"
      }
    ]
  },
  {
    "id": 79,
    "language": "c",
    "year": 2,
    "title": "Extract Register Bitfield [hi:lo]",
    "category": "Bitwise & Register Operations",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given a 32-bit unsigned hex register value and bit bounds hi and lo (0 <= lo <= hi <= 31), extract bits [hi:lo] right-aligned to bit 0.",
    "inputFormat": "Hex register value, integer hi, integer lo separated by spaces.",
    "outputFormat": "Print the extracted unsigned decimal value.",
    "constraints": [
      "0 <= lo <= hi <= 31"
    ],
    "sampleInput": "0xABCD1234 11 4",
    "sampleOutput": "35",
    "explanation": "0x1234 -> bits [11:4] are 0x23 = 35 decimal.",
    "hint": "Shift right by lo, then mask with width = hi - lo + 1 (handle width == 32 safely).",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int hi, lo;\n    // Extract bitfield [hi:lo]\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reg;\n    int hi, lo;\n    if (scanf(\"%x %d %d\", &reg, &hi, &lo) == 3) {\n        int width = hi - lo + 1;\n        uint32_t mask = (width == 32) ? 0xFFFFFFFFu : ((1u << width) - 1u);\n        printf(\"%u\\n\", (reg >> lo) & mask);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "0xABCD1234 11 4",
        "expected": "35"
      },
      {
        "input": "0xFF 7 4",
        "expected": "15"
      },
      {
        "input": "0x80000005 31 31",
        "expected": "1"
      }
    ]
  },
  {
    "id": 80,
    "language": "c",
    "year": 2,
    "title": "UART Even Parity Bit Generator",
    "category": "Bitwise & Register Operations",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Compute the UART even parity bit for an 8-bit byte (0..255). Output 1 if the number of 1-bits in the byte is odd (so adding the parity bit makes total 1s even), else 0.",
    "inputFormat": "A single integer byte value (0..255).",
    "outputFormat": "Print 0 or 1.",
    "constraints": [
      "0 <= byte <= 255"
    ],
    "sampleInput": "65",
    "sampleOutput": "0",
    "explanation": "65 ('A') is 01000001 (two 1-bits, already even), so even parity bit is 0.",
    "hint": "XOR all 8 bits together: b ^= b >> 4; b ^= b >> 2; b ^= b >> 1; return b & 1.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int b;\n    // Compute even parity bit\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int b;\n    if (scanf(\"%u\", &b) == 1) {\n        uint8_t x = (uint8_t)b;\n        x ^= x >> 4;\n        x ^= x >> 2;\n        x ^= x >> 1;\n        printf(\"%u\\n\", x & 1u);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "65",
        "expected": "0"
      },
      {
        "input": "7",
        "expected": "1"
      },
      {
        "input": "255",
        "expected": "0"
      }
    ]
  },
  {
    "id": 81,
    "language": "c",
    "year": 2,
    "title": "Manhattan Distance Between Points",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Define a struct Point { int x; int y; } and compute the Manhattan distance |x1 - x2| + |y1 - y2| between two coordinates.",
    "inputFormat": "Four space-separated integers: x1 y1 x2 y2.",
    "outputFormat": "Print the Manhattan distance.",
    "constraints": [
      "-100000 <= x, y <= 100000"
    ],
    "sampleInput": "2 5 7 1",
    "sampleOutput": "9",
    "explanation": "|2 - 7| + |5 - 1| = 5 + 4 = 9.",
    "hint": "Use struct Point and llabs() or manual abs difference.",
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main(void) {\n    struct Point p1, p2;\n    // Read points and print Manhattan distance\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main(void) {\n    struct Point p1, p2;\n    if (scanf(\"%d %d %d %d\", &p1.x, &p1.y, &p2.x, &p2.y) == 4) {\n        long long dx = llabs((long long)p1.x - p2.x);\n        long long dy = llabs((long long)p1.y - p2.y);\n        printf(\"%lld\\n\", dx + dy);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "2 5 7 1",
        "expected": "9"
      },
      {
        "input": "-3 -4 3 4",
        "expected": "14"
      },
      {
        "input": "10 10 10 10",
        "expected": "0"
      }
    ]
  },
  {
    "id": 82,
    "language": "c",
    "year": 2,
    "title": "Highest Priority RTOS Task",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given N RTOS tasks each with an integer id and priority, store them in an array of struct Task and print the id of the highest-priority task. If priorities tie, choose the smaller id.",
    "inputFormat": "Line 1: N. Next N lines: id and priority.",
    "outputFormat": "Print the selected task id.",
    "constraints": [
      "1 <= N <= 1000"
    ],
    "sampleInput": "3\n102 4\n101 7\n105 7",
    "sampleOutput": "101",
    "explanation": "Tasks 101 and 105 tie at priority 7; 101 has the smaller id.",
    "hint": "Track best struct Task and replace when t.priority > best.priority || (t.priority == best.priority && t.id < best.id).",
    "starterCode": "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    int priority;\n} Task;\n\nint main(void) {\n    int n;\n    // Find highest-priority task\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\ntypedef struct {\n    int id;\n    int priority;\n} Task;\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    Task best;\n    scanf(\"%d %d\", &best.id, &best.priority);\n    for (int i = 1; i < n; i++) {\n        Task t;\n        scanf(\"%d %d\", &t.id, &t.priority);\n        if (t.priority > best.priority || (t.priority == best.priority && t.id < best.id)) {\n            best = t;\n        }\n    }\n    printf(\"%d\\n\", best.id);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n102 4\n101 7\n105 7",
        "expected": "101"
      },
      {
        "input": "2\n5 1\n9 3",
        "expected": "9"
      },
      {
        "input": "1\n42 10",
        "expected": "42"
      }
    ]
  },
  {
    "id": 83,
    "language": "c",
    "year": 2,
    "title": "Sensor Packet Validator",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Easy",
    "xp": 20,
    "description": "A SensorPacket struct has node_id (1..255), temp_c (-40..125), and mv (2800..3600). Read a packet and print VALID if all fields are within range, otherwise INVALID.",
    "inputFormat": "Three space-separated integers: node_id temp_c mv.",
    "outputFormat": "Print VALID or INVALID.",
    "constraints": [
      "Inputs fit in int."
    ],
    "sampleInput": "12 27 3310",
    "sampleOutput": "VALID",
    "explanation": "All three fields lie inside their valid bounds.",
    "hint": "Store fields in a struct and check all three range conditions.",
    "starterCode": "#include <stdio.h>\n\ntypedef struct {\n    int node_id;\n    int temp_c;\n    int mv;\n} SensorPacket;\n\nint main(void) {\n    SensorPacket p;\n    // Validate SensorPacket\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\ntypedef struct {\n    int node_id;\n    int temp_c;\n    int mv;\n} SensorPacket;\n\nint main(void) {\n    SensorPacket p;\n    if (scanf(\"%d %d %d\", &p.node_id, &p.temp_c, &p.mv) == 3) {\n        int ok = (p.node_id >= 1 && p.node_id <= 255)\n              && (p.temp_c >= -40 && p.temp_c <= 125)\n              && (p.mv >= 2800 && p.mv <= 3600);\n        printf(\"%s\\n\", ok ? \"VALID\" : \"INVALID\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "12 27 3310",
        "expected": "VALID"
      },
      {
        "input": "0 25 3300",
        "expected": "INVALID"
      },
      {
        "input": "5 130 3300",
        "expected": "INVALID"
      }
    ]
  },
  {
    "id": 84,
    "language": "c",
    "year": 2,
    "title": "Circular Ring Buffer Simulation",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Simulate a circular ring buffer of capacity C over Q operations. Each operation is 'PUSH x' (print FULL if full, else insert without printing) or 'POP' (print EMPTY if empty, else print the popped integer).",
    "inputFormat": "Line 1: C and Q. Next Q lines: 'PUSH x' or 'POP'.",
    "outputFormat": "Print output lines produced by FULL PUSHes and POP operations.",
    "constraints": [
      "1 <= C <= 100",
      "1 <= Q <= 500"
    ],
    "sampleInput": "2 6\nPUSH 10\nPUSH 20\nPUSH 30\nPOP\nPOP\nPOP",
    "sampleOutput": "FULL\n10\n20\nEMPTY",
    "explanation": "Third PUSH hits capacity 2 -> FULL. First two POPs return 10 and 20; third POP returns EMPTY.",
    "hint": "Maintain head, tail, count in a RingBuffer struct and advance indices modulo C.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    int data[105];\n    int cap, head, tail, count;\n} RingBuffer;\n\nint main(void) {\n    // Simulate ring buffer operations\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    int data[105];\n    int cap, head, tail, count;\n} RingBuffer;\n\nint main(void) {\n    int c, q;\n    if (scanf(\"%d %d\", &c, &q) != 2) return 0;\n    RingBuffer rb = { .cap = c, .head = 0, .tail = 0, .count = 0 };\n    for (int i = 0; i < q; i++) {\n        char op[16];\n        scanf(\"%15s\", op);\n        if (strcmp(op, \"PUSH\") == 0) {\n            int x;\n            scanf(\"%d\", &x);\n            if (rb.count == rb.cap) {\n                printf(\"FULL\\n\");\n            } else {\n                rb.data[rb.tail] = x;\n                rb.tail = (rb.tail + 1) % rb.cap;\n                rb.count++;\n            }\n        } else if (strcmp(op, \"POP\") == 0) {\n            if (rb.count == 0) {\n                printf(\"EMPTY\\n\");\n            } else {\n                printf(\"%d\\n\", rb.data[rb.head]);\n                rb.head = (rb.head + 1) % rb.cap;\n                rb.count--;\n            }\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "2 6\nPUSH 10\nPUSH 20\nPUSH 30\nPOP\nPOP\nPOP",
        "expected": "FULL\n10\n20\nEMPTY"
      },
      {
        "input": "2 5\nPUSH 1\nPOP\nPUSH 2\nPUSH 3\nPOP",
        "expected": "1\n2"
      },
      {
        "input": "1 2\nPOP\nPUSH 9",
        "expected": "EMPTY"
      }
    ]
  },
  {
    "id": 85,
    "language": "c",
    "year": 2,
    "title": "Button Debounce State Machine",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given N raw GPIO button samples (0 or 1) and a debounce threshold T, a press event is counted whenever the button transitions into the stable pressed state after T consecutive 1s (and must drop back to 0 before another press can trigger). Print total press events.",
    "inputFormat": "Line 1: N and T. Line 2: N space-separated bits (0 or 1).",
    "outputFormat": "Print the total number of debounced press events.",
    "constraints": [
      "1 <= T <= N <= 10000"
    ],
    "sampleInput": "10 3\n1 0 1 1 1 1 0 1 1 1",
    "sampleOutput": "2",
    "explanation": "First isolated 1 bounces back to 0. Next four 1s reach T=3 once (press 1). After 0, final three 1s reach T=3 (press 2).",
    "hint": "Track consecutive_ones and is_pressed boolean; increment presses when consecutive_ones == T && !is_pressed.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, t, s;\n    // Count debounced button press events\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, t, s;\n    if (scanf(\"%d %d\", &n, &t) != 2) return 0;\n    int streak = 0, pressed = 0, events = 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &s);\n        if (s == 1) {\n            streak++;\n            if (!pressed && streak >= t) {\n                pressed = 1;\n                events++;\n            }\n        } else {\n            streak = 0;\n            pressed = 0;\n        }\n    }\n    printf(\"%d\\n\", events);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "10 3\n1 0 1 1 1 1 0 1 1 1",
        "expected": "2"
      },
      {
        "input": "6 3\n1 1 0 1 1 0",
        "expected": "0"
      },
      {
        "input": "5 1\n1 0 1 0 1",
        "expected": "3"
      }
    ]
  },
  {
    "id": 86,
    "language": "c",
    "year": 2,
    "title": "Traffic Light Finite State Machine",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Medium",
    "xp": 50,
    "description": "A traffic light FSM cycles RED -> GREEN -> YELLOW -> RED on each TICK event. Given a starting state and K ticks, print the final state.",
    "inputFormat": "Starting state string (RED, GREEN, or YELLOW) and non-negative integer K.",
    "outputFormat": "Print the final state name.",
    "constraints": [
      "0 <= K <= 1000000000"
    ],
    "sampleInput": "RED 4",
    "sampleOutput": "GREEN",
    "explanation": "RED (0) -> GREEN (1) -> YELLOW (2) -> RED (3) -> GREEN (4).",
    "hint": "Map state string to enum 0, 1, 2, then compute (state + k) % 3.",
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\ntypedef enum { STATE_RED = 0, STATE_GREEN = 1, STATE_YELLOW = 2 } LightState;\n\nint main(void) {\n    char s[16];\n    long long k;\n    // Compute final FSM state\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <string.h>\n\ntypedef enum { STATE_RED = 0, STATE_GREEN = 1, STATE_YELLOW = 2 } LightState;\n\nint main(void) {\n    char s[16];\n    long long k;\n    if (scanf(\"%15s %lld\", s, &k) != 2) return 0;\n    int st = STATE_RED;\n    if (strcmp(s, \"GREEN\") == 0) st = STATE_GREEN;\n    else if (strcmp(s, \"YELLOW\") == 0) st = STATE_YELLOW;\n    const char *names[3] = {\"RED\", \"GREEN\", \"YELLOW\"};\n    printf(\"%s\\n\", names[(st + k) % 3]);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "RED 4",
        "expected": "GREEN"
      },
      {
        "input": "YELLOW 1",
        "expected": "RED"
      },
      {
        "input": "GREEN 0",
        "expected": "GREEN"
      }
    ]
  },
  {
    "id": 87,
    "language": "c",
    "year": 2,
    "title": "XOR Packet Frame Checksum",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Medium",
    "xp": 50,
    "description": "A serial frame consists of N payload bytes (0..255) followed by 1 received XOR checksum byte. Print VALID if XOR of all N payload bytes equals the received checksum, otherwise CORRUPT.",
    "inputFormat": "Line 1: N. Line 2: N payload integers followed by 1 checksum integer.",
    "outputFormat": "Print VALID or CORRUPT.",
    "constraints": [
      "1 <= N <= 1000",
      "Each byte in 0..255."
    ],
    "sampleInput": "3\n10 20 30 0",
    "sampleOutput": "VALID",
    "explanation": "10 ^ 20 ^ 30 = 0, which matches the received checksum 0.",
    "hint": "XOR all N payload bytes and compare to the (N+1)-th byte.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    int n, b;\n    // Verify XOR packet checksum\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    int n, b;\n    if (scanf(\"%d\", &n) != 1) return 0;\n    uint8_t xr = 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &b);\n        xr ^= (uint8_t)b;\n    }\n    int cs;\n    scanf(\"%d\", &cs);\n    printf(\"%s\\n\", (xr == (uint8_t)cs) ? \"VALID\" : \"CORRUPT\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n10 20 30 0",
        "expected": "VALID"
      },
      {
        "input": "3\n170 85 15 240",
        "expected": "VALID"
      },
      {
        "input": "2\n12 15 1",
        "expected": "CORRUPT"
      }
    ]
  },
  {
    "id": 88,
    "language": "c",
    "year": 2,
    "title": "Lookup Table Linear Interpolation",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Thermistor calibration uses N sorted (x, y) table points. Given a query xq within [x[0], x[N-1]], linearly interpolate y and print it rounded to 2 decimal places.",
    "inputFormat": "Line 1: N and xq. Next N lines: x y pairs (double).",
    "outputFormat": "Print interpolated y rounded to 2 decimal places.",
    "constraints": [
      "2 <= N <= 100",
      "x values are strictly increasing",
      "x[0] <= xq <= x[N-1]"
    ],
    "sampleInput": "3 15.0\n0.0 100.0\n10.0 80.0\n20.0 40.0",
    "sampleOutput": "60.00",
    "explanation": "15.0 is halfway between 10.0 (y=80) and 20.0 (y=40), so y = 60.00.",
    "hint": "Find segment [x[i], x[i+1]] containing xq and return y[i] + (xq - x[i]) * (y[i+1] - y[i]) / (x[i+1] - x[i]).",
    "starterCode": "#include <stdio.h>\n\ntypedef struct {\n    double x, y;\n} LutPoint;\n\nint main(void) {\n    int n;\n    double xq;\n    LutPoint lut[105];\n    // Linearly interpolate xq in LUT\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\ntypedef struct {\n    double x, y;\n} LutPoint;\n\nint main(void) {\n    int n;\n    double xq;\n    LutPoint lut[105];\n    if (scanf(\"%d %lf\", &n, &xq) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%lf %lf\", &lut[i].x, &lut[i].y);\n    double ans = lut[n - 1].y;\n    for (int i = 0; i < n - 1; i++) {\n        if (xq >= lut[i].x && xq <= lut[i + 1].x) {\n            ans = lut[i].y + (xq - lut[i].x) * (lut[i + 1].y - lut[i].y) / (lut[i + 1].x - lut[i].x);\n            break;\n        }\n    }\n    printf(\"%.2f\\n\", ans);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 15.0\n0.0 100.0\n10.0 80.0\n20.0 40.0",
        "expected": "60.00"
      },
      {
        "input": "2 2.5\n0.0 0.0\n10.0 50.0",
        "expected": "12.50"
      },
      {
        "input": "2 10.0\n0.0 10.0\n10.0 30.0",
        "expected": "30.00"
      }
    ]
  },
  {
    "id": 89,
    "language": "c",
    "year": 2,
    "title": "Fixed-Point Q8.8 Multiplication",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Medium",
    "xp": 50,
    "description": "In FPU-less microcontrollers, Q8.8 fixed-point numbers represent x * 256 as integers. Given two Q8.8 integers a and b, compute their Q8.8 product ((int32_t)a * (int32_t)b) >> 8.",
    "inputFormat": "Two space-separated signed integers a and b (representing Q8.8 values).",
    "outputFormat": "Print the resulting Q8.8 integer.",
    "constraints": [
      "-32768 <= a, b <= 32767"
    ],
    "sampleInput": "384 512",
    "sampleOutput": "768",
    "explanation": "384 is 1.5 in Q8.8, 512 is 2.0 in Q8.8; 1.5 * 2.0 = 3.0 = 768 in Q8.8.",
    "hint": "Promote to int32_t before multiplying, then divide/shift by 256.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    int32_t a, b;\n    // Compute Q8.8 product\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    int32_t a, b;\n    if (scanf(\"%d %d\", &a, &b) == 2) {\n        int32_t prod = (a * b) / 256;\n        printf(\"%d\\n\", prod);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "384 512",
        "expected": "768"
      },
      {
        "input": "256 256",
        "expected": "256"
      },
      {
        "input": "-128 512",
        "expected": "-256"
      }
    ]
  },
  {
    "id": 90,
    "language": "c",
    "year": 2,
    "title": "I2C Write Frame Pack",
    "category": "Structs, Ring Buffers & State Machines",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Pack an I2C register transaction into 3 uppercase hex bytes: byte 0 = (addr7 << 1) | rw_bit, byte 1 = reg, byte 2 = data.",
    "inputFormat": "Four space-separated integers: addr7 (0..127), rw (0 or 1), reg (0..255), data (0..255).",
    "outputFormat": "Print the 3 hex bytes separated by spaces (2 uppercase hex digits each).",
    "constraints": [
      "0 <= addr7 <= 127",
      "rw in {0, 1}",
      "0 <= reg, data <= 255"
    ],
    "sampleInput": "104 0 117 1",
    "sampleOutput": "D0 75 01",
    "explanation": "(104 << 1) | 0 = 208 (0xD0), reg 117 = 0x75, data 1 = 0x01.",
    "hint": "Use uint8_t variables and print with %02X %02X %02X.",
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int addr7, rw, reg, data;\n    // Pack I2C frame bytes\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int addr7, rw, reg, data;\n    if (scanf(\"%u %u %u %u\", &addr7, &rw, &reg, &data) == 4) {\n        uint8_t b0 = (uint8_t)(((addr7 & 0x7Fu) << 1) | (rw & 1u));\n        uint8_t b1 = (uint8_t)(reg & 0xFFu);\n        uint8_t b2 = (uint8_t)(data & 0xFFu);\n        printf(\"%02X %02X %02X\\n\", b0, b1, b2);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "104 0 117 1",
        "expected": "D0 75 01"
      },
      {
        "input": "60 1 0 255",
        "expected": "79 00 FF"
      },
      {
        "input": "80 0 16 42",
        "expected": "A0 10 2A"
      }
    ]
  },
  {
    "id": 91,
    "language": "c",
    "year": 2,
    "title": "Selection Sort Ascending",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Sort an array of N integers in ascending order using Selection Sort and print the sorted array.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the N sorted integers separated by spaces.",
    "constraints": [
      "1 <= N <= 2000"
    ],
    "sampleInput": "5\n64 25 12 22 11",
    "sampleOutput": "11 12 22 25 64",
    "explanation": "Repeatedly select the minimum element from the unsorted suffix.",
    "hint": "For i = 0..N-2, find min_idx in i..N-1 and swap with arr[i].",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[2005];\n    // Implement selection sort\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[2005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 0; i < n - 1; i++) {\n        int m = i;\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[m]) m = j;\n        }\n        int t = arr[i]; arr[i] = arr[m]; arr[m] = t;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n64 25 12 22 11",
        "expected": "11 12 22 25 64"
      },
      {
        "input": "4\n3 -1 0 3",
        "expected": "-1 0 3 3"
      },
      {
        "input": "1\n5",
        "expected": "5"
      }
    ]
  },
  {
    "id": 92,
    "language": "c",
    "year": 2,
    "title": "Insertion Sort Ascending",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Sort an array of N integers in ascending order using Insertion Sort (ideal for small or nearly-sorted firmware buffers).",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the sorted array separated by spaces.",
    "constraints": [
      "1 <= N <= 2000"
    ],
    "sampleInput": "5\n12 11 13 5 6",
    "sampleOutput": "5 6 11 12 13",
    "explanation": "Each key is inserted into its proper place in the sorted prefix.",
    "hint": "Shift elements greater than key one position to the right.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[2005];\n    // Implement insertion sort\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[2005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 1; i < n; i++) {\n        int key = arr[i], j = i - 1;\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j];\n            j--;\n        }\n        arr[j + 1] = key;\n    }\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], (i + 1 < n) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "5\n12 11 13 5 6",
        "expected": "5 6 11 12 13"
      },
      {
        "input": "3\n9 7 5",
        "expected": "5 7 9"
      },
      {
        "input": "4\n1 2 3 4",
        "expected": "1 2 3 4"
      }
    ]
  },
  {
    "id": 93,
    "language": "c",
    "year": 2,
    "title": "Merge Two Sorted Sensor Streams",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given two sorted integer arrays of sizes N and M, merge them into a single sorted sequence in O(N + M) time.",
    "inputFormat": "Line 1: N and M. Line 2: N sorted integers. Line 3: M sorted integers.",
    "outputFormat": "Print the merged N + M sorted integers separated by spaces.",
    "constraints": [
      "1 <= N, M <= 5000"
    ],
    "sampleInput": "3 4\n1 4 7\n2 3 5 8",
    "sampleOutput": "1 2 3 4 5 7 8",
    "explanation": "Two pointers merge both streams in linear time.",
    "hint": "Advance whichever pointer points to the smaller element, then flush remaining items.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, m, a[5005], b[5005], out[10010];\n    // Merge two sorted arrays\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, m, a[5005], b[5005], out[10010];\n    if (scanf(\"%d %d\", &n, &m) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (int i = 0; i < m; i++) scanf(\"%d\", &b[i]);\n    int i = 0, j = 0, k = 0;\n    while (i < n && j < m) out[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];\n    while (i < n) out[k++] = a[i++];\n    while (j < m) out[k++] = b[j++];\n    for (int p = 0; p < k; p++) printf(\"%d%s\", out[p], (p + 1 < k) ? \" \" : \"\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3 4\n1 4 7\n2 3 5 8",
        "expected": "1 2 3 4 5 7 8"
      },
      {
        "input": "2 2\n10 20\n5 15",
        "expected": "5 10 15 20"
      },
      {
        "input": "1 1\n3\n3",
        "expected": "3 3"
      }
    ]
  },
  {
    "id": 94,
    "language": "c",
    "year": 2,
    "title": "Lower Bound Binary Search",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Given a sorted array of N integers (may contain duplicates) and a target value, find the first 0-based index where arr[index] >= target. If all elements are smaller than target, print N.",
    "inputFormat": "Line 1: N and target. Line 2: N sorted space-separated integers.",
    "outputFormat": "Print the lower bound index.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6 5\n1 3 5 5 5 8",
    "sampleOutput": "2",
    "explanation": "Index 2 is the first position whose value is >= 5.",
    "hint": "Initialize low = 0, high = N; while (low < high) if (arr[mid] < target) low = mid + 1; else high = mid.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, target, arr[10005];\n    // Lower bound binary search\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, target, arr[10005];\n    if (scanf(\"%d %d\", &n, &target) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int low = 0, high = n;\n    while (low < high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid;\n    }\n    printf(\"%d\\n\", low);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6 5\n1 3 5 5 5 8",
        "expected": "2"
      },
      {
        "input": "4 10\n1 2 3 4",
        "expected": "4"
      },
      {
        "input": "4 0\n2 4 6 8",
        "expected": "0"
      }
    ]
  },
  {
    "id": 95,
    "language": "c",
    "year": 2,
    "title": "First Signal Peak Index",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Medium",
    "xp": 50,
    "description": "Find the 0-based index of the first local peak in an array of N signal samples, where a peak is strictly greater than its existing neighbors (arr[i] > arr[i-1] if i>0, and arr[i] > arr[i+1] if i<N-1). Print -1 if none.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print the 0-based index of the first peak, or -1.",
    "constraints": [
      "1 <= N <= 10000"
    ],
    "sampleInput": "6\n1 3 7 4 9 2",
    "sampleOutput": "2",
    "explanation": "Index 2 has value 7, which is > 3 and > 4.",
    "hint": "Check boundary conditions i == 0 and i == N - 1 carefully.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    // Find first peak index\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 0; i < n; i++) {\n        int left_ok = (i == 0) || (arr[i] > arr[i - 1]);\n        int right_ok = (i == n - 1) || (arr[i] > arr[i + 1]);\n        if (left_ok && right_ok) {\n            printf(\"%d\\n\", i);\n            return 0;\n        }\n    }\n    printf(\"-1\\n\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\n1 3 7 4 9 2",
        "expected": "2"
      },
      {
        "input": "3\n5 5 5",
        "expected": "-1"
      },
      {
        "input": "4\n10 8 6 4",
        "expected": "0"
      }
    ]
  },
  {
    "id": 96,
    "language": "c",
    "year": 2,
    "title": "Sliding Window Maximum",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Given N sensor values and window size K, find the maximum value in every contiguous window of size K in O(N) time using a monotonic deque.",
    "inputFormat": "Line 1: N and K. Line 2: N space-separated integers.",
    "outputFormat": "Print (N - K + 1) maximums separated by spaces.",
    "constraints": [
      "1 <= K <= N <= 10000"
    ],
    "sampleInput": "8 3\n1 3 -1 -3 5 3 6 7",
    "sampleOutput": "3 3 5 5 6 7",
    "explanation": "Windows of size 3 have maximums 3, 3, 5, 5, 6, 7.",
    "hint": "Store indices in an array deque; pop front when out of window and pop back while arr[dq[back]] <= arr[i].",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, k, arr[10005], dq[10005];\n    // Compute sliding window maximums\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, k, arr[10005], dq[10005];\n    if (scanf(\"%d %d\", &n, &k) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    int front = 0, back = 0;\n    for (int i = 0; i < n; i++) {\n        while (front < back && dq[front] <= i - k) front++;\n        while (front < back && arr[dq[back - 1]] <= arr[i]) back--;\n        dq[back++] = i;\n        if (i >= k - 1) {\n            printf(\"%d%s\", arr[dq[front]], (i + 1 < n) ? \" \" : \"\\n\");\n        }\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "8 3\n1 3 -1 -3 5 3 6 7",
        "expected": "3 3 5 5 6 7"
      },
      {
        "input": "4 2\n4 2 1 5",
        "expected": "4 2 5"
      },
      {
        "input": "3 1\n9 2 7",
        "expected": "9 2 7"
      }
    ]
  },
  {
    "id": 97,
    "language": "c",
    "year": 2,
    "title": "Balanced Brackets Validator",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Given a string containing (), [], and {}, use a stack array to determine if all brackets are balanced and properly nested. Print VALID or INVALID.",
    "inputFormat": "A single string of bracket characters.",
    "outputFormat": "Print VALID or INVALID.",
    "constraints": [
      "1 <= length <= 1000"
    ],
    "sampleInput": "{[()]}",
    "sampleOutput": "VALID",
    "explanation": "Every opening bracket matches its corresponding closing bracket in LIFO order.",
    "hint": "Push opening brackets onto a char stack; on closing bracket check top matches.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char s[1005], stk[1005];\n    // Validate balanced brackets\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    char s[1005], stk[1005];\n    if (scanf(\"%1004s\", s) != 1) return 0;\n    int top = 0, ok = 1;\n    for (int i = 0; s[i] != '\\0' && ok; i++) {\n        char c = s[i];\n        if (c == '(' || c == '[' || c == '{') {\n            stk[top++] = c;\n        } else {\n            if (top == 0) { ok = 0; break; }\n            char open = stk[--top];\n            if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) ok = 0;\n        }\n    }\n    if (top != 0) ok = 0;\n    printf(\"%s\\n\", ok ? \"VALID\" : \"INVALID\");\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "{[()]}",
        "expected": "VALID"
      },
      {
        "input": "([)]",
        "expected": "INVALID"
      },
      {
        "input": "(((",
        "expected": "INVALID"
      }
    ]
  },
  {
    "id": 98,
    "language": "c",
    "year": 2,
    "title": "Matrix Diagonal Sum",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Easy",
    "xp": 20,
    "description": "Given an N x N square matrix, compute the sum of both the primary diagonal (i == j) and secondary diagonal (i + j == N - 1) without double-counting the center element when N is odd.",
    "inputFormat": "Line 1: N. Next N lines: N integers each.",
    "outputFormat": "Print the diagonal sum.",
    "constraints": [
      "1 <= N <= 50"
    ],
    "sampleInput": "3\n1 2 3\n4 5 6\n7 8 9",
    "sampleOutput": "25",
    "explanation": "(1 + 5 + 9) + (3 + 7) = 25 (center 5 counted once).",
    "hint": "Add mat[i][i] and if (i != n - 1 - i) add mat[i][n - 1 - i].",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, mat[55][55];\n    // Compute matrix diagonal sum\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    int n, mat[55][55];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++) scanf(\"%d\", &mat[i][j]);\n    long long sum = 0;\n    for (int i = 0; i < n; i++) {\n        sum += mat[i][i];\n        if (i != n - 1 - i) sum += mat[i][n - 1 - i];\n    }\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "3\n1 2 3\n4 5 6\n7 8 9",
        "expected": "25"
      },
      {
        "input": "2\n1 2\n3 4",
        "expected": "10"
      },
      {
        "input": "1\n42",
        "expected": "42"
      }
    ]
  },
  {
    "id": 99,
    "language": "c",
    "year": 2,
    "title": "3-Tap Median Spike Filter",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Remove single-sample ADC glitches using a 3-tap median filter. For an array of N readings (N >= 3), output the median of each consecutive triplet (arr[i], arr[i+1], arr[i+2]) for i = 0..N-3.",
    "inputFormat": "Line 1: N. Line 2: N space-separated integers.",
    "outputFormat": "Print (N - 2) filtered median values separated by spaces.",
    "constraints": [
      "3 <= N <= 10000"
    ],
    "sampleInput": "6\n20 22 999 23 24 25",
    "sampleOutput": "22 23 24 24",
    "explanation": "Triplet [20,22,999]->22, [22,999,23]->23, [999,23,24]->24, [23,24,25]->24; the 999 spike is rejected!",
    "hint": "For 3 values a, b, c, median = a + b + c - min(a,b,c) - max(a,b,c).",
    "starterCode": "#include <stdio.h>\n\nstatic int median3(int a, int b, int c) {\n    // Return middle value of a, b, c\n    return a;\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 0; i <= n - 3; i++) {\n        printf(\"%d%s\", median3(arr[i], arr[i + 1], arr[i + 2]), (i + 1 <= n - 3) ? \" \" : \"\\n\");\n    }\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nstatic int median3(int a, int b, int c) {\n    if ((a <= b && b <= c) || (c <= b && b <= a)) return b;\n    if ((b <= a && a <= c) || (c <= a && a <= b)) return a;\n    return c;\n}\n\nint main(void) {\n    int n, arr[10005];\n    if (scanf(\"%d\", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    for (int i = 0; i <= n - 3; i++) {\n        printf(\"%d%s\", median3(arr[i], arr[i + 1], arr[i + 2]), (i + 1 <= n - 3) ? \" \" : \"\\n\");\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "6\n20 22 999 23 24 25",
        "expected": "22 23 24 24"
      },
      {
        "input": "3\n50 10 30",
        "expected": "30"
      },
      {
        "input": "5\n5 5 5 5 5",
        "expected": "5 5 5"
      }
    ]
  },
  {
    "id": 100,
    "language": "c",
    "year": 2,
    "title": "Discrete Integer PID Step",
    "category": "Searching, Sorting & Firmware Algorithms",
    "difficulty": "Hard",
    "xp": 100,
    "description": "Execute one step of a discrete integer PID controller: err = setpoint - measured, new_integral = integral + err, derivative = err - prev_err, output = Kp * err + Ki * new_integral + Kd * derivative. Print 'output err new_integral'.",
    "inputFormat": "Seven space-separated integers: setpoint measured prev_err integral Kp Ki Kd.",
    "outputFormat": "Print output, err, and new_integral separated by spaces.",
    "constraints": [
      "All inputs fit in 32-bit int; compute output in 64-bit long long."
    ],
    "sampleInput": "100 85 10 20 2 1 3",
    "sampleOutput": "80 15 35",
    "explanation": "err = 100 - 85 = 15, new_integral = 20 + 15 = 35, derivative = 15 - 10 = 5, output = 2*15 + 1*35 + 3*5 = 30 + 35 + 15 = 80.",
    "hint": "Follow the exact order: compute err, update integral, compute derivative, then compute PID sum.",
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    long long sp, meas, prev_err, integral, kp, ki, kd;\n    // Compute discrete PID step\n    return 0;\n}\n",
    "solution": "#include <stdio.h>\n\nint main(void) {\n    long long sp, meas, prev_err, integral, kp, ki, kd;\n    if (scanf(\"%lld %lld %lld %lld %lld %lld %lld\", &sp, &meas, &prev_err, &integral, &kp, &ki, &kd) == 7) {\n        long long err = sp - meas;\n        long long new_integral = integral + err;\n        long long deriv = err - prev_err;\n        long long output = kp * err + ki * new_integral + kd * deriv;\n        printf(\"%lld %lld %lld\\n\", output, err, new_integral);\n    }\n    return 0;\n}\n",
    "testCases": [
      {
        "input": "100 85 10 20 2 1 3",
        "expected": "80 15 35"
      },
      {
        "input": "50 50 0 10 4 2 1",
        "expected": "20 0 10"
      },
      {
        "input": "0 20 -10 0 3 1 2",
        "expected": "-100 -20 -20"
      }
    ]
  }
];
window.cProblems = cProblems;
