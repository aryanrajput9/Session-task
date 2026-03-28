import { useContext } from 'react';
import { useForm } from 'react-hook-form'

import { MyContext } from '../context/Context';

function SessionForm({ setToggle, }) {

    let { addUser } = useContext(MyContext)

    let { register, handleSubmit, reset, formState: { errors } } = useForm();

    let setInputDataToLoacalStorage = (data) => {
        addUser(data)
        reset()

    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-black/50 fixed top-0 left-0 w-full z-50">

            <form
                onSubmit={handleSubmit(setInputDataToLoacalStorage)}
                className="relative bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[350px] space-y-5 border border-white/20"
            >

                {/* ❌ Close Button */}
                <button
                    type="button"
                    onClick={() => setToggle(false)}
                    className="absolute top-3 right-3 text-white text-xl hover:text-red-400 transition"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold text-white text-center">
                    Study Session Form
                </h2>

                <input
                    {...register("name", { required: "This is required." })}
                    type="text"
                    placeholder="Enter your name"
                    className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.name && < p className="text-red-600" > {errors.duration.message}</p>}

                <select
                    {...register("subject", { required: "This is required." })}

                    className="w-full p-3 rounded-lg bg-white/20 text-white outline-none"
                >
                    <option className='text-black' value="">Select Subject</option>
                    <option className='text-black' value="DSA">DSA</option>
                    <option className='text-black' value="Web Dev">Web Dev</option>
                    <option className='text-black' value="DBMS">DBMS</option>
                    <option className='text-black' value="OS">OS</option>
                </select>
                {errors.name && < p className="text-red-600" > {errors.duration.message}</p>}

                <input minlength="1" maxlength="2"
                    {...register("duration", {
                        required: "This is required.", minLength: {
                            value: 1,

                        },
                        maxLength: {
                            value: 1,
                            message: "max 10 min only"

                        }
                    })}
                    type="number"
                    placeholder="Duration (min)"
                    className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none"
                />
                {errors.duration && < p className="text-red-600" > {errors.duration.message}</p>}
                {errors.duration && < p className="text-red-600" > {errors.duration.maxLength}</p>}
                <select
                    {...register("priorty", { required: "This is required." })}
                    className="w-full p-3 rounded-lg bg-white/20 text-white outline-none"
                >
                    <option className='text-black' value="">Select Priority</option>
                    <option className='text-black' value="Low">Low</option>
                    <option className='text-black' value="Medium">Medium</option>
                    <option className='text-black' value="High">High</option>
                </select>

                <input
                    {...register("date", { required: "This is required." })}
                    type="date"
                    className="w-full p-3 rounded-lg bg-white/20 text-white outline-none"
                />
                {errors.name && < p className="text-red-600" > {errors.duration.message}</p>}

                <button
                    type='submit'
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
                >
                    Save Session
                </button>

            </form>
        </div>
    )
}

export default SessionForm