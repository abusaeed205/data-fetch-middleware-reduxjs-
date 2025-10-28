import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, fetchTodos, remove, toggleTodo } from '../../redux/Features/Todoslice/TodoSlice';

const TodoList = () => {
    const [text, settask] = useState("")
    console.log(text);
    // ০১.state এর মধ্যে আমরা Data পাবো 
    const { items, loading, error } = useSelector((state) => state?.todoes)
    // console.log(useSelector((state) => state?.todoes));
    console.log(items);
    // ০২.dispatch এর মাধ্যমে ডাটা পাঠাবো setData এর মতো 
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchTodos())
    }, [dispatch])

    const handeladdItems = () => {
        dispatch(addTodo(text))
    }


    if (loading) return <div>Loding......</div>
    if (error) return <div>Error{error}</div>

    return (
        <div className='flex flex-col items-center space-x-4 my-10 '>
            <h2 className='text-xl  font-bold'>Todo List app with Redux Middleware</h2>
            <div className=' flex gap-3'>
                <input
                    value={text}
                    onChange={(e) => settask(e.target.value)}
                    type='text' placeholder='add a task' className='px-4 py-4 border border-gray-300 rounded'></input>
                <button onClick={handeladdItems} className='px-4 py-2  bg-green-500 text-white'>Add+</button>
            </div>
            {/* Displaying task  */}
            <ul>
                {
                    items.map(item => (
                        <li key={item.id} className='flex items-center justify-between px-4 py-2 border-b'><span onClick={() => dispatch(toggleTodo(item.id))} className={`${item.completed ? 'line-through' : ""}`}>{item.text || item.title}</span>
                            <button onClick={() => dispatch(remove(item.id))} className='text-red-500 hover:underline'>Remove</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
};

export default TodoList;