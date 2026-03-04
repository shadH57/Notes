import Note from "../modules/note.module.js"




export const getAllNotes = async (req,res) => {
    try{
        const notes = await Note.find().sort({createAt: -1})
        res.status(200).json(notes)
    } catch(err) {
        console.error("Error in getAllNotes controller",err);
        res.status(500).json({message: "Internal server error"})
    }
}

export const getNote = async (req,res) => {
    try{
        const note = await Note.findById(req.params.id)
        if(!note) return res.status(404).json({message: "Note not found"})
        res.status(200).json(note)
    } catch(err) {
        console.error("Error in getNote controller", err);
        res.status(500).json({message: "Internal server error"})
    }
}

export const createNote = async (req,res) => {
    try{
        const {title,content} = req.body
        const newNote = new Note({title: title, content: content})

        await newNote.save()
        console.log(title, content);
        res.status(201).json(newNote)
    } catch(err) {
        console.error("Error in createNote controller", err);
        res.status(500).json({message: "Internal server error"})
    }
}

export const updateNote = async (req,res) => {
    try{
        const {title,content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,{
                title,
                content}
        );

        if (!updatedNote) {
            return res.status(404).json({message: "Note not found"})
        }
        
        res.status(200).json(updatedNote)
    } catch(err){
        console.error("Error in updateNote controller", err);
        res.status(500).json({message: "Internal server error"})
    }
}

export const deleteNote = async (req,res) => {
    try{
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if(!deletedNote) return res.status(404).json({message:"Note not found"})
        res.status(200).json({message: "Note deleted successfuly!"})
    } catch(err) {
        console.error("Error in deleteNote controller!", err);
        res.status(500).json({message: "Internal server error"})
    }
}