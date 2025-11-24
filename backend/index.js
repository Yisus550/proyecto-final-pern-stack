import app from "./src/server.js";
import colors from "colors";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(colors.cyan(`Server is running on http://localhost:${PORT}`));
});
