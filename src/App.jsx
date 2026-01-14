import React, { useEffect, useState } from 'react'

const App = () => {
  const [user, setUser] = useState([])
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUser(data)
      })
  }, [])
  const [count, setCount] = useState(0)
  const plus = () => {
    setCount(prev => prev + 1)
  }
  const minus = () => {
    setCount(prev => prev - 1)
  }
  useEffect(() => {
    console.log('count state boshidan useEffect orqali render boldi');
    const title = document.title
    const fullTitle = title + count
    document.title = fullTitle
  }, [count])
  return (
    <>
      <section className='bg-amber-100 py-20 w-full h-screen flex flex-col justify-between items-center'>
        <div className="mx-auto container">
          {user.length > 0 ?
            <div className="grid grid-cols-3 gap-10">

              {user.map((person, i) => (
                <div className="flex flex-col gap-2 items-center justify-center p-5  rounded-2xl shadow-lg bg-yellow-200 hover:translate-y-1" key={i}>
                  <p>{person.name}</p>
                  <p>{person.username}</p>
                </div>
              ))}

            </div>
            :
            <p className='text-center font-extrabold text-red-500 uppercase '>Users not found</p>
          }
        </div>
        <div className="mx-auto container">
          <div className="flex items-center gap-5">
            <button onClick={plus} className='font-extrabold text-2xl text-green-700'>+</button>
            <p className='text-black font-bold text-3xl'>{count}</p>
            <button onClick={minus} className='font-extrabold text-2xl text-red-700'>-</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
