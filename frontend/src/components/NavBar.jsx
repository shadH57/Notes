import React from "react";
import { Link } from "react-router";
import { PlusIcon } from "lucide-react";
import Button from "@mui/material/Button";

export default function NavBar() {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">
            My Notes
          </h1>
          <Link>
            <Button sx={{
              'background-color' : '#7480ff',
              'color' : 'black'
            }} variant="contained" startIcon={<PlusIcon />}><Link to={"/create"}>Add Note</Link></Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
