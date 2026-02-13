const pets = require("../data/pets");

const isPalindrome = (str) => {
    const cleanedStr = str.toLowerCase().replace(/\s/g, '');
    const reversedStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reversedStr;
}

const getPalindrome = ({ id, name }) => {
    return {
        id,
        name,
        isPalindrome: isPalindrome(name),
        length: name.length
    };
}

const isAnagram = (str1, str2) => {
    const format = (str) =>
        str.toLowerCase().replace(/\s/g, '').split('').sort().join('');

    return format(str1) === format(str2);
}

module.exports = {
    isPalindrome,
    getPalindrome,
    isAnagram
}