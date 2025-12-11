const bookSetRoute = require("@forkjs/group-router");
const bookSetController = require("../controller/bookSetController");
const helperController = require("../controller/helperController");

bookSetRoute.group("/book-set", () => {
  bookSetRoute.post("/create", bookSetController.createBookSet);
  bookSetRoute.get("/list", bookSetController.getAllBookSets);
  bookSetRoute.get("/list/:id", bookSetController.getBookSetById);
  bookSetRoute.put("/update/:id", bookSetController.updateBookSet);
  bookSetRoute.delete("/delete/:id", bookSetController.deleteBookSet);
});

bookSetRoute.group("/get", () => {
  bookSetRoute.get("/boards", helperController.getAllBoards);
  bookSetRoute.get("/mediums", helperController.getAllMediums);
  bookSetRoute.get("/classes", helperController.getAllClasses);
  bookSetRoute.get("/years", helperController.getAllYears);
  bookSetRoute.get("/books", helperController.getAllBooks);
  bookSetRoute.post("/seed", helperController.seedData);
});

module.exports = bookSetRoute;
