import { useState,useEffect } from 'react';
import axios from "axios";
import './App.css';


const API = "http://localhost:5000";

function App() {
  const [task ,setTask ] = useState([]);
  const [form,setForm] = useState({
    List:"",
    id:"",
  });

  async function GetData(){
    try{
      const res = await axios.get(`${API}/api/todo/tasks`);
      setTask(res.data || []);
    } catch (err) {
      console.error("GetData error:", err);
      alert("Failed to fetch task");
    }
  }


  async function Addtask(e) {
    e.preventDefault();
    try {
      const {List, id }= form;
      await axios.post(`${API}/api/todo/add`, {List, id});
      setForm({ List: "",id:""}); // clear input fields after adding
      await GetData(); // refresh task list from backend
      alert ("task added");
    } catch (err){
      console.error("Addtask error:", err);
      alert("Failed to add task");
    }
  }

  async function Updatetask(e) {
    e.preventDefault();
    try {
      const { id, List } = form;
      if (!id) return alert("Please provide task id to update");
      await axios.put(`${API}/api/todo/edit/${id}`, { List });
      setForm({ List: "", id: "" });
      await GetData();
      alert("Task updated");
    } catch (err) {
      console.error("Updatetask error:", err);
      alert("Failed to update task");
    }
  }

    async function Deletetask(id) {
    try {
      if (!window.confirm("Delete this task?")) return;
      await axios.delete(`${API}/api/todo/delete/${id}`);
      await GetData();
      alert("task deleted");
    } catch (err) {
      console.error("Deletetask error:", err);
      alert("Failed to delete task");
    }
  }

  useEffect(() => {
    GetData();
  }, []);


  return (
    <>
  <div className='app'>
    <h2>TO DO LIST</h2>
    <form className='form' onSubmit={Addtask}>
      <h3>ADD TASK</h3>

      <input placeholder='TASK' type='List' value={form.List}
             onChange={(e) => setForm((f) => ({ ...f, List: e.target.value}))}/>
      <button type='submit'>ADD</button>       
    </form>

    <form className='form' onSubmit={Updatetask}>
      <h3>UPDATE TASK</h3>

      <input placeholder='NEW TASK' type='List' value={form.List}
             onChange={(e) => setForm((f) => ({ ...f,List: e.target.value}))} />
      <button type='submit'>UPDATE</button>       
    </form>

    <section className='list'>
      <h3>ALL TASKS</h3>
      {task.length == 0 ? (
        <p>NO TASK</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tasks</th>
                          </tr>
          </thead>
          <tbody>
            {task.map((u) => (
              <tr key= {u.id}>
                <td>{u.id}</td>
                <td>{u.List}</td>
                <td>
                  <button onClick={() =>
                    setForm({
                      id:String(u.id),
                      List: u.List,
                    })
                  }>EDIT</button>
                  <button onClick={() => Deletetask(u.id)}>DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  </div>
    </>
  )
}

export default App;
