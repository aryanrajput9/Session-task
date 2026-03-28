import React, { useContext } from 'react'
import { MyContext } from '../context/Context'

function CompleteTaskPage({ setCompleteToggle }) {

    let { completedTasks } = useContext(MyContext)

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold tracking-wide">
                    ✅ Completed Tasks
                </h1>

                <button
                    onClick={() => setCompleteToggle(false)}
                    className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition shadow-md"
                >
                    ⬅ Back
                </button>
            </div>

            {/* Empty State */}





            {completedTasks.length === 0 ? <div className="flex flex-col items-center justify-center mt-20 text-center">
                <div className="text-6xl mb-4">📂</div>

                <h2 className="text-2xl font-semibold text-gray-300">
                    No Completed Tasks Yet
                </h2>

                <p className="text-gray-500 mt-2">
                    Complete some tasks and they will appear here.
                </p>
            </div> : (
                completedTasks.map((elem) => (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 shadow-xl">
                            <h2 className="text-lg font-semibold">{elem.name}</h2>
                            <p className="text-sm text-gray-400 mt-2">Completed on{elem.date}</p>
                        </div>
                    </div>
                ))
            )
            }
        </div>
    )
}

export default CompleteTaskPage