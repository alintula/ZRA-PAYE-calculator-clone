function calculate() {
    const basicPay = parseFloat(document.getElementById('basicPay').value) || 0;
    const allowances = parseFloat(document.getElementById('allowances').value) || 0;
    const statutory = parseFloat(document.getElementById('statutory').value) || 0;

    const grossPay = basicPay + allowances;
    document.getElementById('grossPay').innerText = "K " + grossPay.toLocaleString();

    // NAPSA (5% capped at 1708.20 for 2025/2026)
    let napsa = basicPay * 0.05;
    if (napsa > 1708.20) napsa = 1708.20;
    document.getElementById('napsa').innerText = "K " + napsa.toFixed(2);

    // NHIMA (1% of Basic)
    const nhima = basicPay * 0.01;
    document.getElementById('nhima').innerText = "K " + nhima.toFixed(2);

    const totalContrib = napsa + nhima + statutory;
    document.getElementById('totalContrib') ? 
        document.getElementById('totalContrib').innerText = "K " + totalContrib.toFixed(2) :
        document.getElementById('totalContributions').innerText = "K " + totalContrib.toFixed(2);

    // PAYE Logic
    let tax = 0;
    if (grossPay > 5100) {
        if (grossPay <= 7100) {
            tax = (grossPay - 5100) * 0.20;
        } else if (grossPay <= 9200) {
            tax = (2000 * 0.20) + (grossPay - 7100) * 0.30;
        } else {
            tax = (2000 * 0.20) + (2100 * 0.30) + (grossPay - 9200) * 0.37;
        }
    }

    document.getElementById('totalTax').innerText = "K " + tax.toFixed(2);
    const totalDeductions = totalContrib + tax;
    document.getElementById('totalDeductions').innerText = "K " + totalDeductions.toFixed(2);
    
    const netSalary = grossPay - totalDeductions;
    document.getElementById('netSalary').innerText = "K " + netSalary.toLocaleString(undefined, {minimumFractionDigits: 2});
}

function resetCalculator() {
    document.getElementById('basicPay').value = '';
    document.getElementById('allowances').value = '';
    document.getElementById('statutory').value = '';
    
    const elementsToReset = ['grossPay', 'napsa', 'nhima', 'totalContributions', 'totalTax', 'totalDeductions', 'netSalary'];
    elementsToReset.forEach(id => {
        document.getElementById(id).innerText = "K 0";
    });
}