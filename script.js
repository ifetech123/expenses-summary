
    function formatNumber(num) {
        return num.toLocaleString("en-NG");
    }

    let amountCells = document.querySelectorAll(".amount");
    let pageOneCells = document.querySelectorAll(".page-one");

    let grandTotal = 0;
    let pageOneTotal = 0;

    // FIRST: calculate using raw numbers
    amountCells.forEach(cell => {
        let value = Number(cell.textContent);
        grandTotal += value;
    });

    pageOneCells.forEach(cell => {
        let value = Number(cell.textContent);
        pageOneTotal += value;
    });

    // THEN: format numbers for display
    amountCells.forEach(cell => {
        cell.textContent = formatNumber(Number(cell.textContent));
    });

    document.getElementById("grandTotal").textContent = formatNumber(grandTotal);
    document.getElementById("pageOneTotal").textContent = formatNumber(pageOneTotal);
