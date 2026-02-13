const getEvenNumbers = (req, res) => {
    const numbers = [15, 18, 3, 9, 6, 2, 12, 14];

    let evenNumbers = [];
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            evenNumbers.push(numbers[i]);
            total += numbers[i];
        }
    }
    evenNumbers.sort((a, b) => a - b);

    res.json({
        total,
        data: evenNumbers
    });
};

module.exports = { getEvenNumbers };
