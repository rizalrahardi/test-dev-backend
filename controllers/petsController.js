const pets = require("../data/pets");
const { getPalindrome } = require("../utils/helpers");

const getPets = (req, res) => res.json(pets);

const addRino = (req, res) => {
    const newPet = {
        id: pets.length + 1,
        type: "Badak",
        breed: "Badak Jawa",
        name: "Rino",
        characteristic: "Pekerja Keras",
        isFavorite: true
    };

    if (pets.some((pet) => pet.name === newPet.name)) {
        res.status(400).json({
            message: "Rino sudah ada"
        });
    } else {
        pets.push(newPet);
        res.status(201).json({
            message: "Rino berhasil ditambahkan",
            data: pets
        });
    }
};

const getFavorites = (req, rest) => {
    const { sort } = req.query;

    let favorites = pets.filter((pet) => pet.isFavorite);

    favorites.sort((a, b) =>
        sort === "desc"
            ? b.name.localeCompare(a.name)
            : a.name.localeCompare(b.name)
    );

    rest.json({
        message: "Berhasil mengambil data favorit",
        jumlah: favorites.length,
        data: favorites
    });
};

const catUpdate = (req, res) => {
    let updatedName = null;

    for (let i = 0; i < pets.length; i++) {
        if (pets[i].breed === "Persia") {
            updatedName = pets[i].name;
            pets[i].breed = "Maine Coon";
        }
    }

    if (!updatedName) {
        return res.status(400).json({
            message: "Kucing Persia sudah di update"
        });
    }

    res.json({
        message: `${updatedName} berhasil diupdate menjadi Maine Coon`,
        data: pets
    });
};

const countByType = (req, res) => {
    const result = {};

    for (let i = 0; i < pets.length; i++) {
        const type = pets[i].type;

        if (result[type]) {
            result[type]++;
        } else {
            result[type] = 1;
        }
    }

    res.json(result);
};

const getPalindromes = (req, res) => {
    const palindromes = pets.map(getPalindrome).filter((pet) => pet.isPalindrome);

    res.json(palindromes);
}

module.exports = {
    getPets,
    addRino,
    getFavorites,
    catUpdate,
    countByType,
    getPalindromes
}