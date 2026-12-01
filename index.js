const express = require('express')
const app = express()
const pool = require('./db.js')

const port = 3003
const cors = require('cors')

app.use(cors())
app.use(express.json())

// let students = []
// let nextID = 1

app.post('/api/students',async(req,res) => {
    const {name, email, studentID, course, mealPlan} = req.body

    if (!name || !email || !studentID || ! course || !mealPlan){
        return res.status(400).json({
            error: "All the fields are required"
        })
    }

    try {
        const result = await pool.query(
            `INSERT INTO Student (name, email, student_id, course, meal_plan) 
            Values ($1,$2,$3,$4,$5)
            RETURNING *`,
            [name, email, studentID, course, mealPlan] 
        )
        res.status(201).json({
            message: "Student registered succesfully", 
            student: result.rows[0]
        })

    } catch (error) {
       if(error.code === 23505){
        return res.status(409).json({
            error: "Email or StudentID alreaady exists"
        })
       } 
       res.status(500).json({
        error: error.message
       })
    }
})

// app.get('/api/students',async(req,res) => {

// })
// READ all students
app.get('/api/students', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM Student ORDER BY id ASC'
    )
    return res.status(200).json({
      students: result.rows
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})

// READ single student by row id
app.get('/api/students/:id', async (req, res) => {
  const { id } = req.params

  try {
    const result = await pool.query(
      'SELECT * FROM Student WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Student not found'
      })
    }

    return res.status(200).json({
      student: result.rows[0]
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})

// UPDATE student by row id
app.put('/api/students/:id', async (req, res) => {
  const { id } = req.params
  const { name, email, studentID, course, mealPlan } = req.body

  if (!name || !email || !studentID || !course || !mealPlan) {
    return res.status(400).json({
      error: 'All the fields are required'
    })
  }

  try {
    const result = await pool.query(
      `UPDATE Student
       SET name = $1,
           email = $2,
           student_id = $3,
           course = $4,
           meal_plan = $5
       WHERE id = $6
       RETURNING *`,
      [name, email, studentID, course, mealPlan, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Student not found'
      })
    }

    return res.status(200).json({
      message: 'Student updated successfully',
      student: result.rows[0]
    })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        error: 'Email or studentID already exists'
      })
    }

    return res.status(500).json({
      error: error.message
    })
  }
})

// DELETE student by row id
app.delete('/api/students/:id', async (req, res) => {
  const { id } = req.params

  try {
    const result = await pool.query(
      'DELETE FROM Student WHERE id = $1 RETURNING *',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Student not found'
      })
    }

    return res.status(200).json({
      message: 'Student deleted successfully',
      student: result.rows[0]
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message
    })
  }
})
app.listen(port,()=> {
    console.log(`Server is running on port http://localhost:${port}`)
})


// create routes for CRUD operations