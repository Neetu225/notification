import React from "react";
import { FlashContext } from "../context/flash";


export default function Dashboard() {

    const { setFlash } = React.useContext(FlashContext);
    return (
        <div className="p-25 flex justify-center">
            <p><a className='rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white' onClick={() => {
                setFlash({ message: "Something was done", 'type': "success" })
            }}>Set Success</a> <a className='rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white' onClick={() => {
                setFlash({ message: "Something was wrong", 'type': "error" })
            }}>Set Error</a></p>
        </div>
    )
}
