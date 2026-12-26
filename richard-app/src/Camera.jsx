import './App.css'

// ros2 run web_video_server web_video_server

function Camera(){
    return(
        <>
            <section id="camera">
                {/* <h1>CAMERA FEED JERE</h1> */}
                <img src="http://localhost:8080/stream?topic=/camera/image_raw" alt="camera feed"/>
            </section>
        </>
    )
}


export default Camera