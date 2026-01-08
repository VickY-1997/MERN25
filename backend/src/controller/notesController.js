import { Note } from "../models/noteModel.js";

export const getAll = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createAt: -1 });
    res.status(200).json({ message: "successfully get all", notes });
  } catch (error) {
    res.status(400).json({ message: "Internal server error" });
    console.log("Error in getting all notes");
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    await newNote.save();
    res.status(201).json({
      message: "New note created successfully",
      newNote: {
        ...newNote._doc,
      },
    });
  } catch (error) {
    res.status(400).json({ message: "Internal server Error" });
    console.log(`Error in creating note : ${error.message}`);
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatingNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true }
    );

    if (!updatingNote)
      return res.status(404).json({ message: "Note not found" });

    res
      .status(200)
      .json({ message: "successfully updated note data", updatingNote });
  } catch (error) {
    res.status(400).json({ message: "Internal server error" });
    console.log(`Error in updating note`);
  }
};

export const deleteNote = async (req, res) => {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);

    if (!deleteNote) return res.status(404).json({ message: "Note not found" });

    res.status(200).json({ message: "successfully deleted note", deleteNote });
  } catch (error) {
    res.status(400).json({ message: "INternal server error" });
    console.log(`Error in deleting note`);
  }
};

export const getNoteOne = async (req, res) => {
  try {
    const oneNote = await Note.findById(req.params.id);

    res.status(200).json({
      message: "successfully getOne",
      note: {
        ...oneNote._doc,
      },
    });
  } catch (error) {
    console.log(`Error in getNote one`);
    res.status(400).json({ message: "INternal server error" });
  }
};
