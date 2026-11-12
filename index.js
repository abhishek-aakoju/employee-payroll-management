
// FUNCTION 1: Calculate HRA (20%)
function calculateHRA(basicSalary) {
    return basicSalary * 0.20;
}

// FUNCTION 2: Calculate DA (15%)
function calculateDA(basicSalary) {
    return basicSalary * 0.15;
}

// FUNCTION 3: Calculate Bonus
function calculateBonus(basicSalary, experience, rating) {

    if (experience > 5 && rating >= 4) {
        return basicSalary * 0.20;
    }
    else if (experience > 3 && rating >= 3) {
        return basicSalary * 0.10;
    }
    else {
        return basicSalary * 0.05;
    }
}

// FUNCTION 4: Calculate Deduction
function calculateDeduction(basicSalary, workingDays) {

    if (workingDays < 30) {
        return (basicSalary / 30) * (30 - workingDays);
    }

    return 0;
}

// FUNCTION 5: Calculate Gross Salary
function calculateGrossSalary(basicSalary, hra, da, bonus) {
    return basicSalary + hra + da + bonus;
}

// FUNCTION 6: Calculate Net Salary
function calculateNetSalary(grossSalary, deduction) {
    return grossSalary - deduction;
}

// FUNCTION 7: Display Payslip
function displayPayslip(name, basicSalary, hra, da, bonus,
    grossSalary, workingDays, deduction, netSalary) {

    console.log("\n========== EMPLOYEE PAYSLIP ==========");
    console.log("Employee Name: " + name);
    console.log("Basic Salary: Rs. " + basicSalary);
    console.log("HRA: Rs. " + hra);
    console.log("DA: Rs. " + da);
    console.log("Bonus: Rs. " + bonus);
    console.log("--------------------------------------");
    console.log("Gross Salary: Rs. " + grossSalary);
    console.log("Working Days: " + workingDays);
    console.log("Salary Deduction: Rs. " + deduction);
    console.log("--------------------------------------");
    console.log("Net Salary: Rs. " + netSalary);
    console.log("======================================");
}

// EMPLOYEE DETAILS
let employeeName = "Rahul";
let basicSalary = 50000;
let experience = 6;
let rating = 5;
let workingDays = 27;

// INPUT VALIDATION
if (
    employeeName === "" ||
    basicSalary < 0 ||
    experience < 0 ||
    rating < 1 ||
    rating > 5 ||
    workingDays < 0 ||
    workingDays > 30
) {
    console.log("Invalid Employee Details");
}
else {

    // CALLING FUNCTIONS
    let hra = calculateHRA(basicSalary);

    let da = calculateDA(basicSalary);

    let bonus = calculateBonus(basicSalary, experience, rating);

    let deduction = calculateDeduction(basicSalary, workingDays);

    let grossSalary = calculateGrossSalary(
        basicSalary, hra, da, bonus
    );

    let netSalary = calculateNetSalary(grossSalary, deduction);

    // DISPLAY PAYSLIP
    displayPayslip(
        employeeName,
        basicSalary,
        hra,
        da,
        bonus,
        grossSalary,
        workingDays,
        deduction,
        netSalary
    );
}
