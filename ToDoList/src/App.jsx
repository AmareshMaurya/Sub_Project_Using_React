import ToDolist  from "./TodoList"
function App() {
  
  return (
    <>
       <style>
        {`
          body {
            margin: 0;
            padding: 0;
            background-color: hsl(0, 0%, 10%);
            font-family: Arial, Helvetica, sans-serif;
          }

          .app-container {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        `}
      </style>
    <div className="app-container">
        <ToDolist />
      </div>
    
    </>
  )
}

export default App
