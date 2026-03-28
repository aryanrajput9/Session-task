import React, { useContext } from 'react'
import { MyContext } from "../context/Context"

function SessionList({ deleteUser, filterData }) {

    let { addToComplete } = useContext(MyContext)

    return (

        <div className='min-h-screen bg-slate-900 flex gap-4  flex-wrap'>

            {filterData.map((elem) => (
                <div key={elem.id} className='bg-white/10 backdrop-blur-lg h-fit  border border-white/20 rounded-2xl p-6 w-80 shadow-xl hover:scale-105 transition duration-300'>

                    {/* Header */}
                    <div className='flex justify-between items-center mb-4'>
                        <h2 className='text-xl text-white font-semibold'>
                            {elem.name}
                        </h2>

                        <span className={`px-3 py-1 
  ${elem.priorty === "High" ? "bg-red-500" :
                                elem.priorty === "Medium" ? "bg-orange-500" :
                                    elem.priorty === "Low" ? "bg-green-500" :
                                        "bg-gray-500"}
  text-xs rounded-full text-white`}>
                            {elem.priorty}
                        </span>
                    </div>

                    {/* Body */}
                    < div className='space-y-2 text-gray-300 text-sm' >

                        <p>📘 Subject: <span className='text-white'>  {elem.subject}</span></p>

                        <p>⏱ Duration: <span className='text-white'>{elem.duration}</span></p>

                        <p>📅 Date: <span className='text-white'>{elem.date}</span></p>

                    </div>

                    {/* Footer */}
                    <div className='flex gap-3 mt-5'>
                        <button onClick={() => addToComplete(elem)} className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition'>
                            Complete
                        </button>

                        <button onClick={() => deleteUser(elem.id)} className='w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition'>
                            Delete
                        </button>
                    </div>

                </div >
            ))
            }

        </div >
    )
}

export default SessionList