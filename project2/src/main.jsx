import { createRoot } from 'react-dom/client'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(<App />)

import { createElement } from 'react'

// const root = createRoot(document.getElementById("root"))
// const reactElement = createElement("h1",null,"Hello from createElement!")

// console.log(reactElement)

// root.render(
//     reactElement
// )


const root = createRoot(document.getElementById('root'))
const reactElement = <h1>Helllo from jsx!</h1>

console.log(reactElement)
root.render(
    reactElement
)