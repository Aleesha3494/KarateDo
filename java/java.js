// PLAYER DATABASE

const players = [

    {
        name:"Rahul",
        totalFights:5,
        wins:4,
        losses:1,
        score:18,

        attacks:[
            "Gyako Tsuki",
            "Mawashi Giri",
            "Kizami Tsuki"
        ]
    },

    {
        name:"Riya",
        totalFights:6,
        wins:6,
        losses:0,
        score:30,

        attacks:[
            "Ura Mawashi Giri",
            "Gyako Tsuki",
            "Nage"
        ]
    },

    {
        name:"Aman",
        totalFights:3,
        wins:2,
        losses:1,
        score:10,

        attacks:[
            "Oi Tsuki",
            "Kizami Tsuki"
        ]
    }

];


// BOUT DATABASE

const bouts = [

    {
        player1:"Rahul",
        player2:"Aman",
        place:"Maharashtra vs Delhi"
    },

    {
        player1:"Riya",
        player2:"Sara",
        place:"India vs Japan"
    }

];


// PLAYER PERFORMANCE

function getPlayerInfo(){

    const input =
        document.getElementById("playerName")
        .value
        .toLowerCase();

    const resultBox =
        document.getElementById("playerResult");

    const player =
        players.find(p =>
            p.name.toLowerCase() === input
        );

    if(!player){

        resultBox.innerHTML =
            "<h2>Player Not Found</h2>";

        return;
    }

    let medal = "";

    if(player.wins >= 6){

        medal = "Gold Medal";

    }

    else if(player.wins >= 4){

        medal = "Silver Medal";

    }

    else if(player.wins >= 2){

        medal = "Bronze Medal";

    }

    else{

        medal = "No Medal";
    }

    let performance = "";

    if(player.score >= 25){

        performance = "Excellent";

    }

    else if(player.score >= 15){

        performance = "Good";

    }

    else{

        performance = "Needs Improvement";
    }

    resultBox.innerHTML = `

        <h2>${player.name}</h2>

        <p>
            <b>Total Fights:</b>
            ${player.totalFights}
        </p>

        <p>
            <b>Wins:</b>
            ${player.wins}
        </p>

        <p>
            <b>Losses:</b>
            ${player.losses}
        </p>

        <p>
            <b>Total Score:</b>
            ${player.score}
        </p>

        <p>
            <b>Medal:</b>
            ${medal}
        </p>

        <p>
            <b>Performance:</b>
            ${performance}
        </p>

        <p>
            <b>Main Attacks:</b>
            ${player.attacks.join(", ")}
        </p>

    `;
}


// BOUT CHECK

function checkBout(){

    const input =
        document.getElementById("playerName")
        .value
        .toLowerCase();

    const resultBox =
        document.getElementById("playerResult");

    const bout =
        bouts.find(b =>
            b.player1.toLowerCase() === input ||
            b.player2.toLowerCase() === input
        );

    if(!bout){

        resultBox.innerHTML =
            "<h2>No Bout Found</h2>";

        return;
    }

    let color = "";

    if(bout.player1.toLowerCase() === input){

        color = "RED (AKA)";
    }

    else{

        color = "BLUE (AO)";
    }

    resultBox.innerHTML = `

        <h2>BOUT DETAILS</h2>

        <p>
            <b>Fight:</b>
            ${bout.player1} VS ${bout.player2}
        </p>

        <p>
            <b>State/Country:</b>
            ${bout.place}
        </p>

        <p>
            <b>Your Kumite Color:</b>
            ${color}
        </p>

    `;
}


// OPEN CHAMPIONS PAGE

function openChampionsPage(){

    window.open(
        "champions.html",
        "_blank"
    );
}