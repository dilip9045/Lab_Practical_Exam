const fs = require('fs');
const express = require('express');
const app = express();


app.get('/' , (req ,res) =>{
    
fs.readFile('input.txt', 'utf8',(err , data) =>{
    if(err){
        console.log("there is a Error");
    }

    const lines = data.trim().split('\n');
    const countlines = lines.length;
    const word = data.trim().split(/\s+/);
    const countWords = word.length;

    const result =  `total lines : ${countlines} and total Words : ${countWords}`;


    fs.writeFile('Output.txt', data , (err) =>{
        if(err){
            console.log(err);
            return;
        };
        console.log('Output written successfully!')
    })
})

})

app.listen(3000 , ()=>{
    console.log('server is running on port Number 3000');
});
    
