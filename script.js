document.getElementById("generate-pdf").addEventListener("click", function () {
    const words = [];
    const definitions = [];
    for (let i = 1; i <= 8; i++) {
        const word = document.getElementById("word" + i).value.trim();
        const definition = document.getElementById("definition" + i).value.trim();
        if (word || definition) { // skip blank rows
            words.push(word);
            definitions.push(definition);
        }
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'letter'); // 215.9 x 279.4 mm

    function drawCutLines() {
        doc.line(107.95, 0, 107.95, 279.4);
        for (let row = 1; row < 4; row++) {
            doc.line(0, row * 69.85, 215.9, row * 69.85);
        }
    }

    // Page 1: words, centered in each box (2 columns x 4 rows)
    drawCutLines();
    doc.setFontSize(20);
    for (let i = 0; i < words.length; i++) {
        const x = i % 2 === 0 ? 54 : 161.9;
        printCentered(words[i], x, i);
    }

    // Page 2: definitions. Columns are swapped so that each one lands
    // behind its word when printed double-sided (flip on long edge)
    doc.addPage();
    drawCutLines();
    doc.setFontSize(14);
    for (let i = 0; i < definitions.length; i++) {
        const x = i % 2 === 0 ? 161.9 : 54;
        printCentered(definitions[i], x, i);
    }

    // Centers text (even multiple lines) in the box for card i
    function printCentered(value, x, i) {
        const lines = doc.splitTextToSize(value, 90);
        const lineHeight = doc.getLineHeight() / doc.internal.scaleFactor;
        const y = Math.floor(i / 2) * 69.85 + 34.925 - (lines.length - 1) * lineHeight / 2;
        doc.text(lines, x, y, { align: 'center', baseline: 'middle' });
    }

    doc.save("flashcards.pdf");
});
