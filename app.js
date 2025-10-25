require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json()); // Parse JSON bodies

const PORT =process.env.PORT || 3000
app.use((req,res,next)=>{
  const time = new Date;
  const rethod = req.method;
  const urreq = req.url;
 
 const logger = ` ${time}  | ${rethod} | ${urreq} \n`
  console.log(logger);
  next();
})

let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build CRUD API', completed: false },
  { id: 3, task: 'finally found the error (static routes before dynamic routes)', completed: true }
  
];

//static routes

app.get('/todos/active', (req, res) => {
  const active = todos.filter((t) => t.completed === false);
  return  res.json(active); // Custom Read!
});

//completed
app.get('/todos/completed', (req, res) => {
  const complete = todos.filter((t) => t.completed === true);
  return  res.json(complete); // Custom Read!
 
});


//dynamic routes
app.get('/',(req,res)=>{
  res.send('im awake')
});
// GET All – Read
app.get('/todos', (req, res) => {
  res.status(200).json(todos); // Send array as JSON
});

//get single task as requested
app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  if(id <= todos.length)
  {
  return res.status(200).json(todos[id -1]);
  }else{
    return res.status(404).json({error:"task not found"})
  } 
});




// POST New – Create
app.post('/todos', (req, res) => {
  const dupplicateSolver = todos.reduce((max,todo)=>(todo.id >max ? todo.id : max),0)//just prevents duplicate doesn't rearrange
  const newTodo = { id: dupplicateSolver + 1, ...req.body }; // Auto-ID
  if(!req.body || typeof req.body.completed !== 'boolean' ){
    return res.status(400).json({error:"task and completed must be a boolean"});
  }
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
});

// PATCH Update – Partial
app.patch('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: 'Not found' });
  res.status(204).send(); // Silent success
});


//get completed tasks


app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});


app.listen(PORT, () =>{


  console.log(`Server on port ${PORT}`)


  } );
