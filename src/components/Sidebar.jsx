import { useState } from "react";
import AsteroidDetails from "./AsteroidDetails";
import ImpactAnalysis from "./ImpactAnalysis";

export default function SimpleToggleSidebar() {
    const [open, setOpen] = useState(true);

    return (
        <div className="flex">

            <aside className={`h-screen bg-neutral-800 text-neutral-100 transition-all duration-300 overflow-y-auto ${open ? "w-128" : "w-0"}`}>

                <AsteroidDetails />

                <ImpactAnalysis />

            </aside>

            <button
                className={`fixed top-0 left-0 h-screen p-2 bg-neutral-900 hover:bg-neutral-700 text-neutral-100 rounded-r transition-all duration-300 w-12 ${open ? "left-128" : "left-0"}`}
                onClick={() => setOpen(!open)}
            >
                {open ? '<' : '>'}
            </button>
        </div>
    );
}
