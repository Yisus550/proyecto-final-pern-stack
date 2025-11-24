import cors from "cors";

const corsOptions = {
  origin: ["http://localhost:3000", process.env.URL_FRONTEND], // Replace with your allowed origin
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  optionsSuccessStatus: 204,
};

export default cors(corsOptions);
