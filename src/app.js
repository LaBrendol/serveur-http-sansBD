const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let courses = [{id: 1, title: 'programmation web', teacher:'Dr charles', credits: 6}, {id: 2, title: 'backend', teacher: 'Dr jiomekong' , credits: 6}];

app.get('/api/health', (req, res) => {
    res.status(200).json({status: 'ok'});
});

app.get('/api/courses', (req, res) => {
    const { teacher } = req.query;
    if (teacher) {
        const filtered = courses.filter(c => c.teacher.toLowerCase().includes(teacher.toLowerCase()));
        return res.json(filtered);
    }     
    res.json(courses);
}); 

app.get ('/api/courses/:id', (req, res) => { 
    const id = Number(req.params.id);
    const course = courses.find(c => c.id === id);
    if(!course){
        res.status(404).json({ error: "course not found" });
        return
    }
    res.json(course);    
                
});  

app.post('/api/courses' , (req, res) => {
    const {title,teacher,credits } = req.body;
    if(!title || !teacher || credits <=0){
        return res.status(400).json({
            error: "donnees invalides"
        });
    }

    const nextID = courses.length > 0? Math.max(...courses.map(c => c.id)) + 1 : 1;
    const newCourse = {
        id: nextID,
        title, 
        teacher,
        credits: Number(credits)
    };
    courses.push(newCourse);
    res.status(201).json(newCourse);
}); 

app.delete('/api/courses/:id',(req,res) => {
    const id = Number(req.params.id);
    const exists = courses.some(c => c.id == id);
    if (!exists){
        return
        res.status(404).json({ error: "course not found"});
    }
    courses = courses.filter(c => c.id!== id);
    res.status(204).send();
});        

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});