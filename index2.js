const express = require("express");
const app = express();
const port = 4921;
const WorldCup =[
    {
        Country:"Nigeria",
        Player: "Victor Osimhen",
        coach: "Jose Peseiro",       
    },
    {
        Country:"Argentina",
        Player: "Lionel Messi",
        coach: "Lionel Scaloni",
    },  

    {
       Country:"France",
        Player: "Kylian Mbappe",
        coach: "Didier Deschamps",
    },

{
     Country: "Brazil",
     Player: "Neymar Jr",
     coach: "Tite",
},
{
    Country: "Germany",
    Player: "Manuel Neuer",
    coach: "Hansi Flick",
},


{ Country: "Spain",
    Player: "Sergio Ramos",
    coach: "Luis Enrique",

},

{
    Country: "Italy",
    Player: "Gianluigi Donnarumma",
    coach: "Roberto Mancini",
},

{ Country: "portugal",
    Player: "Cristiano Ronaldo",
    coach: "Fernando Santos",

}

]

app.get("/", (req, res) => {
    res.send('this is a backend class');
})



app.get("/Worldcup", (req, res) => {
    res.send(WorldCup);
})

app.listen(port, () =>{
console.log(`listening on  ${port}`);
})