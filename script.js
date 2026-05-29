const btn = document.getElementById("btn");
const board = document.getElementById("board");

const movesText =
    document.getElementById("moves");

const timerText =
    document.getElementById("timer");

const winner =
    document.getElementById("winner");

const playAgain =
    document.getElementById("playAgain");

const base =
    "https://twitpic.com/1at";

const TILE_SIZE = 200;

const goal =
[
    0,1,2,
    3,4,5,
    6,7,8
];

let imageURL = "";
let tiles = [];

let moves = 0;
let seconds = 0;
let timer = null;

btn.addEventListener(
    "click",
    loadRandomPuzzle
);

playAgain.addEventListener(
    "click",
    loadRandomPuzzle
);

function getRandomId(){

    return Math.floor(
        Math.random() * 500
    );
}

async function loadRandomPuzzle(){

    winner.style.display = "none";

    board.innerHTML = "";

    clearInterval(timer);

    moves = 0;
    seconds = 0;

    movesText.textContent = "0";
    timerText.textContent = "0";

    const id = getRandomId();

    const pageUrl =
        `${base}${id}`;

    try{

        const res =
            await fetch(pageUrl);

        if(!res.ok)
            return;

        const html =
            await res.text();

        const match =
            html.match(
            /https:\/\/dn3pm25xmtlyu\.cloudfront\.net\/[^"' ]+/
        );

        if(!match)
            return;

        imageURL = match[0];

board.style.backgroundImage =
`
linear-gradient(
rgba(0,0,0,.85),
rgba(0,0,0,.85)
),
url(${imageURL})
`;

        startPuzzle();

    }
    catch(err){

        console.log(err);
    }
}

function startPuzzle(){

    tiles =
    [
        0,1,2,
        3,4,5,
        6,7,8
    ];

    shuffleSolvable();

    timer =
        setInterval(()=>{

            seconds++;

            timerText.textContent =
                seconds;

        },1000);

    render();
}

function inversionCount(arr){

    let inv = 0;

    const nums =
        arr.filter(
            x => x !== 8
        );

    for(let i=0;i<nums.length;i++){

        for(let j=i+1;j<nums.length;j++){

            if(nums[i] > nums[j])
                inv++;
        }
    }

    return inv;
}

function shuffleSolvable(){

    do{

        tiles.sort(
            ()=>Math.random()-0.5
        );

    }
    while(

        inversionCount(tiles)%2!==0 ||

        JSON.stringify(tiles) ===
        JSON.stringify(goal)
    );
}

function render(){

    tiles.forEach(
        (value,index)=>{

        let tile =
            document.getElementById(
                "tile-"+value
            );

        if(!tile){

            tile =
                document.createElement(
                    "div"
                );

            tile.className =
                "tile";

            tile.id =
                "tile-"+value;

            if(value===8){

                tile.classList.add(
                    "empty"
                );

            }
            else{

                const row =
                    Math.floor(
                        value/3
                    );

                const col =
                    value%3;

                tile.style.backgroundImage =
                    `url(${imageURL})`;

                tile.style.backgroundPosition =
                    `${-col*TILE_SIZE}px ${-row*TILE_SIZE}px`;
            }

            tile.addEventListener(
                "click",
                ()=>{

                    const current =
                        tiles.indexOf(
                            value
                        );

                    moveTile(
                        current
                    );
                }
            );

            board.appendChild(
                tile
            );
        }

        const row =
            Math.floor(index/3);

        const col =
            index%3;

        tile.style.left =
            (col*TILE_SIZE)+"px";

        tile.style.top =
            (row*TILE_SIZE)+"px";
    });
}

function moveTile(index){

    const empty =
        tiles.indexOf(8);

    const r1 =
        Math.floor(index/3);

    const c1 =
        index%3;

    const r2 =
        Math.floor(empty/3);

    const c2 =
        empty%3;

    const adjacent =
        Math.abs(r1-r2)+
        Math.abs(c1-c2)===1;

    if(!adjacent)
        return;

    [tiles[index],tiles[empty]] =
    [tiles[empty],tiles[index]];

    moves++;

    movesText.textContent =
        moves;

    render();

    checkWin();
}

function checkWin(){

    if(
        JSON.stringify(tiles) ===
        JSON.stringify(goal)
    ){

        clearInterval(timer);

        setTimeout(()=>{

            winner.style.display =
                "flex";

        },250);
    }
}