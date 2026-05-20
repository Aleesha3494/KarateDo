async function loadPlayer(){

    const result =
    document.getElementById("apiResult");

    result.innerHTML =
    "Loading Karate Player...";

    try{

        const response =
        await fetch(
        "https://randomuser.me/api/"
        );

        const data =
        await response.json();

        const player =
        data.results[0];

        const fights =
        Math.floor(Math.random() * 10) + 1;

        const wins =
        Math.floor(Math.random() * fights);

        const score =
        Math.floor(Math.random() * 40);

        const attacks = [

            "Gyako Tsuki",
            "Mawashi Giri",
            "Oi Tsuki",
            "Ura Mawashi Giri",
            "Kizami Tsuki",
            "Nage"

        ];

        const randomAttack =
        attacks[
            Math.floor(
            Math.random() * attacks.length
            )
        ];

        let medal = "";

        if(wins >= 6){

            medal = "Gold Medal 🥇";
        }

        else if(wins >= 4){

            medal = "Silver Medal 🥈";
        }

        else if(wins >= 2){

            medal = "Bronze Medal 🥉";
        }

        else{

            medal = "No Medal";
        }

        result.innerHTML = `

        <img
        src="${player.picture.large}"

        style="
        width:130px;
        height:130px;
        border-radius:50%;
        object-fit:cover;
        border:4px solid #730313;
        margin-bottom:20px;
        "
        >

        <h3>

        ${player.name.first}
        ${player.name.last}

        </h3>

        <p>

        <b>Country:</b>
        ${player.location.country}

        </p>

        <p>

        <b>Total Fights:</b>
        ${fights}

        </p>

        <p>

        <b>Wins:</b>
        ${wins}

        </p>

        <p>

        <b>Total Score:</b>
        ${score}

        </p>

        <p>

        <b>Main Attack:</b>
        ${randomAttack}

        </p>

        <p>

        <b>Current Medal:</b>
        ${medal}

        </p>

        `;

    }

    catch(error){

        result.innerHTML =
        "API Failed To Load";
    }
}