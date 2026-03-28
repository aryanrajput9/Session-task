import React, { useContext, useState } from 'react'
import { MyContext } from '../context/Context'
import SessionCard from './SessionCard'

function SessionList({ setToggle, setCompleteToggle }) {
    let { user, deleteUser } = useContext(MyContext)
    let [show, setShow] = useState("All")

    const filterData = user.filter((item) => {
        if (show === "All") return true;
        return item.priorty === show
    })
    return (
        <div className='min-h-screen bg-slate-900 p-6'>

            {/* Header */}
            <div className='flex justify-between items-center mb-6'>
                <h1 className='text-2xl font-bold text-white'>
                    📚 Study Sessions
                </h1>

                <div className='flex gap-10'>
                    <button onClick={() => setToggle(true)} className='bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition'>
                        + Add Session
                    </button>

                    <button onClick={() => setCompleteToggle(true)} className='bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition'>
                        Complete Task
                    </button>
                </div>

            </div>

            {/* Search / Filter (optional UI) */}
            <div className='mb-6 flex gap-3'>
                <input
                    type="text"
                    placeholder='Search...'
                    className='flex-1 p-3 rounded-lg bg-white/10 text-white placeholder-gray-400 outline-none'
                />

                <select onChange={(e) => setShow(e.target.value)} className='p-3 rounded-lg bg-white/10 text-white outline-none'>
                    <option value="All" className='text-black'>All</option>
                    <option value="High" className='text-black'>High</option>
                    <option value="Medium" className='text-black'>Medium</option>
                    <option value="Low" className='text-black'>Low</option>
                </select>
            </div>

            {/* Cards Grid */}
            {user.length === 0 ? (
                <h2 className="text-white text-xl text-center w-full mt-10">
                    No Task Found 🚫
                </h2>
            ) : (
                <SessionCard
                    filterData={filterData}
                    deleteUser={deleteUser}
                />
            )}
        </div >
    )
}

export default SessionList