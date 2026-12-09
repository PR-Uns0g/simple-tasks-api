import { app } from "./app.js";
const port = Number(process.env.PORT) || 1234;
app.listen(port, () => {
    console.log(`Server is listening at: http://localhost:${port}`);
});
