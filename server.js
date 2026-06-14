require("dotenv").config();

const app = require("./app");

const connectDB =
require("./config/db");

const PORT =
process.env.PORT || 5000;

async function startServer() {

  try {

    // Connect Mongo
    await connectDB();

    // Start Express
    app.listen(PORT, () => {

      console.log(
        `Server running on port ${PORT}`
      );

    });

  }

  catch (error) {

    console.error(
      "Server startup failed:",
      error
    );

    process.exit(1);

  }

}

startServer();