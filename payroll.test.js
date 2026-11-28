const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePayroll, calculateBonus, calculateDeduction } = require('./index');

test('sample employee net salary', () => {
    const p = calculatePayroll('Rahul', 50000, 6, 5, 27);
    assert.equal(p.netSalary, 72500);
});
test('bonus tiers preserve original rules', () => {
    assert.equal(calculateBonus(1000, 6, 4), 200);
    assert.equal(calculateBonus(1000, 4, 3), 100);
    assert.equal(calculateBonus(1000, 3, 5), 50);
});
test('full attendance has no deduction', () => {
    assert.equal(calculateDeduction(30000, 30), 0);
});
test('invalid data is rejected', () => {
    for (const args of [
        [' ', 100, 1, 3, 30],
        ['A', NaN, 1, 3, 30],
        ['A', 100, 1, 6, 30],
        ['A', 100, 1, 3, 31]
    ]) {
        assert.throws(() => calculatePayroll(...args), TypeError);
    }
});
