import React, { useEffect } from 'react';
import { initializeNotes } from './reducers/noteReducer'
import { useDispatch, useSelector } from 'react-redux'
import NewNote from './components/NewNote.jsx'
import About from './components/About.jsx'
import Notes from './components/Notes.jsx'
import VisibilityFilter from './components/VisibilityFilter.jsx'
import Notification from './components/Notification.jsx'
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  AppBar,
  Toolbar,
  IconButton,
  Link as Link2,
  Button
} from '@material-ui/core'
import { Alert } from '@material-ui/lab'
import {
  BrowserRouter as Router,
  Switch, Route, Link, useParams, useRouteMatch, Redirect, useHistory
} from "react-router-dom"

const padding = { paddingRight: 5 }

const Menu = () => {
  const padding = { paddingRight: 5 }
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">home</Button>
        <Button color="inherit" component={Link} to="/create">create</Button>
        <Button color="inherit" component={Link} to="/about">about</Button>
      </Toolbar>
    </AppBar>
  )
}

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(initializeNotes())
  }, [dispatch])

  const notiList = useSelector(state => state.notification)

  return (
    <Router>
      {notiList && <Alert severity="success"><Notification /></Alert>}
      <Menu />
      <Switch>
        <Route path="/create"><NewNote /></Route>
        <Route path="/about"><About /></Route>
        <Route path="/"><Notes /></Route>
      </Switch>
    </Router>
  )
}

export default App;
