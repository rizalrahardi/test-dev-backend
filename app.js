const express = require("express");
const app = express();

const petsRoutes = require("./routes/petsRoutes");
const numbersRoutes = require("./routes/numbersRoutes");
const utilsRoutes = require("./routes/utilsRoutes");

app.use(express.json());

app.use("/api/pets", petsRoutes);
app.use("/api/even-numbers", numbersRoutes);
app.use("/api/utils", utilsRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));