# Employee Payroll Calculator

A JavaScript console exercise that demonstrates functions, conditional logic, input validation and salary calculations using a sample employee.

## Calculation rules

- HRA: 20% of basic salary
- DA: 15% of basic salary
- Bonus: 20% for experience above five years and rating at least four; otherwise 10% for experience above three years and rating at least three; otherwise 5%
- Deduction: proportional to days absent from a fixed 30-day month
- Net salary: gross salary minus deduction

These are illustrative rules, not statutory payroll or tax calculations.

## Run locally

Install Node.js 20 or newer, clone this repository and run:

```sh
node index.js
node --test payroll.test.js
```

The included sample produces a net salary of Rs. 72,500. Edit the sample arguments to explore other inputs.

## Structure

- `index.js`: calculation functions, validation and console output
- `payroll.test.js`: tests covering sample salary, bonus tiers, deductions and invalid inputs

## Future improvements

Interactive input, currency rounding, configurable salary rules and persistent employee records. This project currently has no database or web interface.
