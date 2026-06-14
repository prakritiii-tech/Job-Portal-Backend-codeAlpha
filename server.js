const express =
  require("express");

const dotenv =
  require("dotenv");

const cors =
  require("cors");

const connectDB =
  require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/jobs",
  require("./routes/jobRoutes")
);

app.get("/", (req, res) => {
  res.send(
    "Job Portal API Running"
  );
});
app.use(
  "/uploads",
  express.static("uploads")
);

app.use(
  "/api/resume",
  require("./routes/resumeRoutes")
);

app.use(
  "/api/applications",
  require(
    "./routes/applicationRoutes"
  )
);

app.use(
  "/api/dashboard",
  require(
    "./routes/dashboardRoutes"
  )
);
const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(
    `Server Running on ${PORT}`
  )
);