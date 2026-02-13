const { isAnagram } = require("../utils/helpers");
const caseData = require("../data/case");

const checkAnagram = (req, res) => {
    const { str1, str2 } = req.body;
    const result = isAnagram(str1, str2);
    res.json({ result });
};

const formatJson = (req, res) => {
    const result = {
        total: 0,
        data: {}
    };

    caseData.data.forEach((item) => {
        const { category, code, name, total } = item;

        result.total += total;

        if (!result.data[category]) {
            result.data[category] = {
                category,
                total: 0,
                data: {},
            };
        }

        result.data[category].total += total;

        if (!result.data[category].data[code]) {
            result.data[category].data[code] = {
                total: 0,
                data: [],
            };
        }

        result.data[category].data[code].total += total;

        result.data[category].data[code].data.push({
            name,
            total,
        });
    });

    const formatted = {
        total: result.total,
        data: Object.values(result.data),
    };

    res.json(formatted);
};


module.exports = { checkAnagram, formatJson };