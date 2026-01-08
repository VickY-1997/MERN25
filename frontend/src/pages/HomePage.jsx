import React, { useEffect, useState } from "react";
import Nav from "../components/Nav";
import RateLimited from "../components/RateLimited";
import axios from "axios";
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound";

const ApiUrl = "http://localhost:1997/api/";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:1997/api/");
        setNotes(res.data.notes);
        setIsRateLimited(false);
      } catch (error) {
        console.log(`Error in fetching Notes : ${error.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);


  return (
    <>
      <div className="min-h-screen">
        <Nav />
        {isRateLimited && <RateLimited />}
        <div className="max-w-7xl mx-auto p-4 mt-6">
          {loading && 
            <div className="text-center text-primary py-10 text-2xl">
              Loading Notes...
            </div>
          }
          {notes.length === 0 && <NotesNotFound/>}
          {notes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{notes.map(note => (
              <NoteCard key={note._id} noteData={note} setNotes={setNotes}/>
            ))}</div>
          )}
        </div>
      </div>
    </>
  );
};

export default HomePage;
