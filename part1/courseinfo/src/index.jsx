import React from 'react';
import ReactDOM from 'react-dom';
import { useState } from 'react'
// import './index.css';
// import App from './App';
// import * as serviceWorker from './serviceWorker';

const History = (props) => {
  // console.log("pros:", props)
  if (props.allClicks.length === 0) {
    return (
      <div>
        the app is used by presisng the buttons
      </div>
    )
  }
  return (
    <div>
      button press history: {props.allClicks.join(' ')}
    </div>
  )
}

const Display = (props) => {
  return (
    <div>the count is:{props.counter}</div>
  )
}

const Button = ({ onClick, text }) => {
  return (
    <button onClick={onClick}>
      {text}
    </button>
  )
}


const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts : [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  const [counter, setCounter] = useState(0)

  const [clicks, setClicks] = useState({
    left: 0, right: 0
  })
  const [allClicks, setAll] =useState([])
 
  // setTimeout(
  //   () => setCounter(counter + 1),
  //   1000
  // )

  const handleLeftClick = () => {
    const newClicks = {
      ...clicks,
      left: clicks.left + 1
    }
    setClicks(newClicks)
    setAll(allClicks.concat('L'))
    // console.log(clicks)
  }

  const handleRightClick = () => {
    const newClicks = {
      ...clicks,
      right: clicks.right + 1
    }
    setClicks(newClicks)
    setAll(allClicks.concat('R'))
    // console.log(clicks)
  }
  // debugger 
  const addCount = () =>{
    // console.log('clicked')
    setCounter(counter + 1)
  }
  const setZero = () => { 
    setCounter(0)
    setClicks({left: 0, right: 0 })
  }
  //const setLeft = () => setCounter(left + 1)
  //const setRight = () => setCounter(right + 1)

  const partsString ="hellos"
  // console.log('rendering..', counter)

  

  return (
    <div>
      <Header name={course.name}/>
      <Content parts={course.parts}/>
      <Total parts={course.parts}/>
      <Display counter={counter}/>
      <Display counter={clicks.left} />
      <Display counter={clicks.right} />
      <Button text="+" onClick={addCount}/>
      <Button text="reset" onClick={setZero} />
      <Button text="left" onClick={handleLeftClick} />
      <Button text="right" onClick={handleRightClick} />
      <div><History allClicks={allClicks}/></div>

    </div>
  )
}

const Header = (props) => {
  console.log(props)
  return(
    <div>
      <h1>{props.name}</h1>
    </div>
  )
}



class Welcome extends React.Component {
  render()
  {
    const product = []
    this.props.parts.forEach(value => {
      console.log(value)  // numbers 1, -1, 3, 5 are printed, each to own line
      product.push(value)
    })
    return <h1>Hello, {product[0].name}</h1>;
  }
}

const Content = (props) => {
    // console.log(props);
  return(
    <div>
      <div>
        <Part name={props.parts[0].name} excercise={props.parts[0].exercises}/>
        <Part name={props.parts[1].name} excercise={props.parts[1].exercises}/>
        <Part name={props.parts[2].name} excercise={props.parts[2].exercises}/>
      </div>


    </div>
  )
}

const Part = (props) => {
  return(
    <p>
      {props.name} {props.excercise}
    </p>
  )
}

const Total = (props) => {
  let total=props.parts[0].exercises+props.parts[1].exercises+props.parts[2].exercises
  return(
    <div>
      <p>Number of exercises {total}</p>
    </div>
  )
}


ReactDOM.render(<App />, document.getElementById('root'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
// serviceWorker.unregister();
