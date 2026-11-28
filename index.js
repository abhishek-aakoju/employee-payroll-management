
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

function validateEmployee(name, basicSalary, experience, rating, workingDays) {
    return typeof name === "string" && name.trim().length > 0 &&
        Number.isFinite(basicSalary) && basicSalary >= 0 &&
        Number.isFinite(experience) && experience >= 0 &&
        Number.isFinite(rating) && rating >= 1 && rating <= 5 &&
        Number.isInteger(workingDays) && workingDays >= 0 && workingDays <= 30;
}

function calculatePayroll(name, basicSalary, experience, rating, workingDays) {
    if (!validateEmployee(name, basicSalary, experience, rating, workingDays)) {
        throw new TypeError("Invalid Employee Details");
    }
    const hra = calculateHRA(basicSalary);
    const da = calculateDA(basicSalary);
    const bonus = calculateBonus(basicSalary, experience, rating);
    const deduction = calculateDeduction(basicSalary, workingDays);
    const grossSalary = calculateGrossSalary(basicSalary, hra, da, bonus);
    const netSalary = calculateNetSalary(grossSalary, deduction);
    return { name, basicSalary, hra, da, bonus, grossSalary, workingDays, deduction, netSalary };
}

if (require.main === module) {
    const p = calculatePayroll("Rahul", 50000, 6, 5, 27);
    displayPayslip(p.name, p.basicSalary, p.hra, p.da, p.bonus,
        p.grossSalary, p.workingDays, p.deduction, p.netSalary);
}

module.exports = { calculatePayroll, validateEmployee, calculateBonus, calculateDeduction };
