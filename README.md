# Fastest Log Secret Redactor: Mask PII & Keys

Redacts API-style keys, email addresses, and 16-digit card numbers from a log input file.

## Approach

The program reads and writes the file as `latin1`, preserving each input byte one-to-one, including non-ASCII UTF-8 bytes. It applies three ordered regex passes: keys, emails, then card numbers. Each pass is skipped when its trigger is absent (`_`, `@`, or any digit, respectively) to avoid unnecessary scans.

## Run

With Node.js 22, place one `.in` file in the input directory and run:

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The matching `.out` file is written to the output directory.

Owner: g90306863-bot

Bounty: https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f

Referral code: 5jpa7t59
