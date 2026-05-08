import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'

function App() {
 const [tasks, settasks] = useState([])

  function handleOnDrag(e ,name) {
    e.dataTransfer.setData("name",name);
  }

  function handleOnDragOver(e) {
    e.preventDefault()
  }

  // function handleOnDrop(e) {
  //   const name = e.dataTransfer.getData("name")
  //   if(tasks) {
  //     return {...tasks ,name }
  //   } else {
  //     return ([name])
  //   }
  // }

  function handleOnDrop(e) {
    const name = e.dataTransfer.getData("name")
    settasks([...tasks.filter((taskname)=> taskname !== name) , name])
  }

  return (
    <>
      <main className='bg-[#2F2F2D] min-h-screen text-white min-w-full flex  gap-30 px-50 items-center'>
        <section className='py-20 gap-3 flex flex-col '>
          <div className='flex justify-center font-semibold text-2xl rounded-md'>Drag And Drop</div>
        <div className='border border-gray-500 px-40  py-3 ' draggable
          onDragStart={(e)=> {
            handleOnDrag(e , "Task1")
          }}
        
        >Task1</div>

        <div className='border border-gray-500 my-2 px-40  py-3' draggable 
         onDragStart={(e)=> {
            handleOnDrag(e , "Task2")
          }}
        
        >Task2</div>
        <div className='border border-gray-500 my-2 px-40 py-3' draggable 
         onDragStart={(e)=> {
            handleOnDrag(e , "Task3")
          }}
        
        >Task3</div>
        <div className='border border-gray-500 my-2 px-40 py-3' draggable 
         onDragStart={(e)=> {
            handleOnDrag(e , "Task4")
          }}
        >Task4</div>
        </section>


        <main className='w-1/2 border border-gray-500 h-95 flex flex-col gap-5 rounded-md items-center py-4 ' onDragOver={handleOnDragOver}
          onDrop={handleOnDrop}
        >
          Todo List

          {tasks && tasks.map((taskname)=> {
            return (

              <div key={taskname} className='text-xl px-20 border border-grey-500 w-80  py-3 flex justify-center' draggable onDragStart={(e)=> {
                handleOnDrag(e ,taskname)
              }}>

                {taskname}
              </div>
            )
          })}
        </main>
      </main>
    </>
  )
}

export default App
