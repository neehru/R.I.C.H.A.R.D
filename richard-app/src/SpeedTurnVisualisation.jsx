import './App.css'

let maxSpeed = 5; let maxTurn = 5;


function SpeedTurnVisualisation( { speedTurn }){

    function DrawSpeedVisualisation(canvas, speed){
        if (canvas != null){
            // let canvas = document.getElementById("speedCanvas");
            let ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, canvas.width, canvas.height); 
            ctx.fillStyle = "red";
            ctx.fillRect(0, 0, ((speed/maxSpeed)*canvas.width), canvas.height/4);
        }
    }

    return(
        <>
            <section id="speedTurnVisuals">
                <section id="speedVisuals">
                    <p> {speedTurn.linear} ms<sup>-1</sup></p>
                    <canvas id="speedCanvas" ref={(canvas) => DrawSpeedVisualisation(canvas, speedTurn.linear)}></canvas>
                </section>
                <section id="turnVisuals">
                    <p> {speedTurn.angular} rads<sup>-1</sup></p>
                </section>
            </section>
        </>
    )
}


export default SpeedTurnVisualisation