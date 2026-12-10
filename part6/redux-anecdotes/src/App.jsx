import React, { useEffect }  from 'react'
import { useSelector, useDispatch } from 'react-redux'
import AnecdoteList from './components/AnecdoteList.jsx'
import NewAnecdote from './components/NewAnecdote.jsx'
import Notification from './components/Notification.jsx'
import Filter from './components/Filter.jsx'
import {initializeAnecdotes} from './reducers/anecdoteReducer'

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(initializeAnecdotes())
  }, [dispatch])

  const notiList = useSelector(state => state.notification)

  return (
    <div>
      <h2>Anecdotes</h2>
      <Filter />
      {notiList.length > 0 && <Notification />}
      <AnecdoteList />
      <h3>create new</h3>
      <NewAnecdote />
    </div>
  )
}

export default App
