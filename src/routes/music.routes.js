const express = require("express");
const musicContoller = require("../contollers/music.contoller");
const authMiddleware = require("../middleware/auth.middleware");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});

const router = express.Router();

router.post(
  "/upload",
  authMiddleware.authArtist,
  upload.single("music"),
  musicContoller.createMusic,
);
router.post(
  "/album",
  authMiddleware.authArtist,
  upload.single("music"),
  musicContoller.createAlbum,
);

router.get("/", authMiddleware.authUser, musicContoller.getAllMusics);
router.get("/albums", authMiddleware.authUser, musicContoller.getAllAlbums);
router.get(
  "/albums/:albumId",
  authMiddleware.authUser,
  musicContoller.getAllAlbumsById,
);

module.exports = router;
